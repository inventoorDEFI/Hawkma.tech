#!/usr/bin/env python3
"""Hawkma (حوكمتك) insurance-compliance prototype: local server.

Zero third-party dependencies (Python 3.9+ stdlib only). Runs fully offline
against a local Ollama (http://127.0.0.1:11434) with qwen2.5:7b + bge-m3.

  python3 server.py            -> http://127.0.0.1:8123

Endpoints
  GET  /api/health             Ollama reachability + models + corpus stats
  GET  /api/samples            bundled sample circulars (real regulation excerpts)
  GET  /api/corpus             all corpus articles (for source links in the UI)
  POST /api/extract            NDJSON stream: articles -> obligations, quote-verified
  POST /api/ask                beneficiary Q&A (RAG over the corpus, Arabic answer)
"""
import difflib
import hashlib
import json
import math
import os
import re
import sys
import threading
import unicodedata
import time
import urllib.error
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

ROOT = os.path.dirname(os.path.abspath(__file__))
DATA = os.path.join(ROOT, "data")
CORPUS_DIR = os.path.join(DATA, "corpus")
SAMPLES_DIR = os.path.join(DATA, "samples")
CACHE_DIR = os.path.join(DATA, "cache")
PRECOMP_DIR = os.path.join(DATA, "precomputed")
OLLAMA = os.environ.get("OLLAMA_URL", "http://127.0.0.1:11434")
CHAT_MODEL = os.environ.get("HAWKMA_CHAT_MODEL", "qwen2.5:7b")
EMBED_MODEL = os.environ.get("HAWKMA_EMBED_MODEL", "bge-m3")
HOST = os.environ.get("HAWKMA_HOST", "127.0.0.1")
PORT = int(os.environ.get("HAWKMA_PORT", "8123"))
PARALLEL = int(os.environ.get("HAWKMA_PARALLEL", "2"))
os.makedirs(CACHE_DIR, exist_ok=True)

# ---------------------------------------------------------------------------
# Arabic normalisation + quote verification
# ---------------------------------------------------------------------------
TASHKEEL = re.compile(r"[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640\uFC5E-\uFC63\uFE70-\uFE7F\u200c-\u200f]")
CHAR_MAP = {"أ": "ا", "إ": "ا", "آ": "ا", "ٱ": "ا", "ى": "ي", "ة": "ه", "ؤ": "و", "ئ": "ي", "ی": "ي", "ک": "ك"}
for i, d in enumerate("٠١٢٣٤٥٦٧٨٩"):
    CHAR_MAP[d] = str(i)
for i, d in enumerate("۰۱۲۳۴۵۶۷۸۹"):
    CHAR_MAP[d] = str(i)


def _norm_char(c):
    if TASHKEEL.match(c):
        return ""
    if "\uFB50" <= c <= "\uFEFF":  # Arabic presentation forms -> base letters
        c = unicodedata.normalize("NFKC", c).strip() or " "
    c = "".join(CHAR_MAP.get(x, x) for x in c)
    if c.isalnum():
        return c.lower()
    return " "  # punctuation / whitespace -> single space (collapsed below)


def normalize_with_map(text):
    """Return (normalized, index_map) where index_map[i] = index in original."""
    out, idx = [], []
    prev_space = True
    for i, ch in enumerate(text):
        n = _norm_char(ch)
        if not n:
            continue
        if n == " ":
            if prev_space:
                continue
            prev_space = True
        else:
            prev_space = False
        for c in n:
            out.append(c)
            idx.append(i)
    while out and out[-1] == " ":
        out.pop(); idx.pop()
    return "".join(out), idx


def normalize(text):
    return normalize_with_map(text)[0]


def verify_quote(quote, article_text):
    """Literal containment after normalisation. Returns (ok, [start,end] in original or None)."""
    q = normalize(quote or "").strip()
    if len(q) < 12:
        return False, None
    a, amap = normalize_with_map(article_text)
    pos = a.find(q)
    if pos < 0:
        return False, None
    start = amap[pos]
    end = amap[pos + len(q) - 1] + 1
    return True, [start, end]


def explain_mismatch(quote, article_text):
    """For a rejected quote: which source words the model dropped / which words it invented."""
    q = normalize(quote or "").split()
    a = normalize(article_text or "").split()
    sm = difflib.SequenceMatcher(None, a, q, autojunk=False)
    blocks = [b for b in sm.get_matching_blocks() if b.size]
    if not blocks:
        return {"missing": [], "added": [" ".join(q[:12])], "match_ratio": 0.0}
    a0, a1 = blocks[0].a, blocks[-1].a + blocks[-1].size
    sm2 = difflib.SequenceMatcher(None, a[a0:a1], q, autojunk=False)
    missing, added = [], []
    for tag, i1, i2, j1, j2 in sm2.get_opcodes():
        if tag in ("delete", "replace"):
            missing.append(" ".join(a[a0 + i1:a0 + i2]))
        if tag in ("insert", "replace"):
            added.append(" ".join(q[j1:j2]))
    return {"missing": missing[:5], "added": added[:5], "match_ratio": round(sm2.ratio(), 2)}


# ---------------------------------------------------------------------------
# Article splitting
# ---------------------------------------------------------------------------
HEAD_RE = re.compile(
    r"^[ \t\u200f\u200e]*((?:ال)?ماد[ةه]\s*(?:\(?\s*[0-9٠-٩]+\s*\)?|(?:ال)?[\u0600-\u06FF]+(?:\s+(?:و?ال[\u0600-\u06FF]+|عشر[ةه]?))*))\s*(?:[:：\-–—]\s*([^\n]{0,120}))?\s*$",
    re.M,
)
PARA_RE = re.compile(r"^[:\.]?([0-9٠-٩]{1,3}(?: [0-9٠-٩])?)(?:\s*[\.\-\)]\s*|(?=[\u0600-\u06FF]))\S", re.M)


def split_articles(text):
    text = text.replace("\r\n", "\n").replace("\r", "\n")
    heads = [m for m in HEAD_RE.finditer(text)]
    arts = []
    if heads:
        preamble = text[: heads[0].start()].strip()
        for i, m in enumerate(heads):
            end = heads[i + 1].start() if i + 1 < len(heads) else len(text)
            heading = m.group(1).strip() + ((": " + m.group(2).strip()) if m.group(2) else "")
            body = text[m.end():end].strip()
            if body:
                arts.append({"heading": heading, "text": body})
        if preamble and len(preamble) > 200 and not arts:
            arts.insert(0, {"heading": "تمهيد", "text": preamble})
    if not arts:
        paras = list(PARA_RE.finditer(text))
        if len(paras) >= 2:
            for i, m in enumerate(paras):
                end = paras[i + 1].start() if i + 1 < len(paras) else len(text)
                num = m.group(1)
                num = "".join(reversed(num.split(" "))) if " " in num else num
                arts.append({"heading": "الفقرة " + normalize(num), "text": text[m.start():end].strip()})
    if not arts:  # last resort: ~1200-char chunks on line boundaries
        buf, n = "", 1
        for line in text.split("\n"):
            if len(buf) + len(line) > 1200 and buf:
                arts.append({"heading": "مقطع %d" % n, "text": buf.strip()}); n += 1; buf = ""
            buf += line + "\n"
        if buf.strip():
            arts.append({"heading": "مقطع %d" % n, "text": buf.strip()})
    for i, a in enumerate(arts):
        a["index"] = i
    return arts


# ---------------------------------------------------------------------------
# Ollama helpers
# ---------------------------------------------------------------------------
def http_json(url, payload=None, timeout=300):
    data = json.dumps(payload).encode() if payload is not None else None
    req = urllib.request.Request(url, data=data, headers={"Content-Type": "application/json"})
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return json.loads(r.read().decode("utf-8"))


def ollama_status():
    try:
        tags = http_json(OLLAMA + "/api/tags", timeout=3)
        names = [m.get("name", "") for m in tags.get("models", [])]
        has = lambda want: any(n == want or n.startswith(want + ":") or n.split(":")[0] == want for n in names)
        return {"reachable": True, "models": names, "chat_model": CHAT_MODEL, "chat_ready": has(CHAT_MODEL),
                "embed_model": EMBED_MODEL, "embed_ready": has(EMBED_MODEL)}
    except Exception as e:
        return {"reachable": False, "error": str(e)[:200], "chat_model": CHAT_MODEL, "chat_ready": False,
                "embed_model": EMBED_MODEL, "embed_ready": False}


def chat(messages, schema=None, num_predict=600, timeout=240):
    payload = {"model": CHAT_MODEL, "messages": messages, "stream": False, "keep_alive": "30m",
               "options": {"temperature": 0, "num_ctx": 4096, "num_predict": num_predict, "seed": 7}}
    if schema is not None:
        payload["format"] = schema
    r = http_json(OLLAMA + "/api/chat", payload, timeout=timeout)
    return r.get("message", {}).get("content", ""), r


def embed(texts, timeout=600):
    r = http_json(OLLAMA + "/api/embed", {"model": EMBED_MODEL, "input": texts, "keep_alive": "30m"}, timeout=timeout)
    return r["embeddings"]


# ---------------------------------------------------------------------------
# Extraction
# ---------------------------------------------------------------------------
APPLIES = ["شركة التأمين", "وسيط التأمين", "وكيل التأمين", "أصحاب المهن الحرة", "مقدم خدمات مطالبات (TPA)", "جميع الشركات المرخصة"]
OWNERS = ["إدارة المطالبات", "إدارة الالتزام", "إدارة الشكاوى وخدمة العملاء", "إدارة الاكتتاب والمنتجات", "المالية", "المخاطر", "المراجعة الداخلية", "تقنية المعلومات", "الشؤون القانونية", "مجلس الإدارة واللجان"]
SCHEMA = {
    "type": "object",
    "properties": {
        "obligations": {
            "type": "array",
            "maxItems": 2,
            "items": {
                "type": "object",
                "properties": {
                    "title": {"type": "string"},
                    "quote": {"type": "string"},
                    "applies_to": {"type": "string", "enum": APPLIES},
                    "deadline": {"type": "string"},
                    "risk": {"type": "string", "enum": ["high", "medium", "low"]},
                    "owner": {"type": "string", "enum": OWNERS},
                    "beneficiary_impact": {"type": "boolean"},
                },
                "required": ["title", "quote", "applies_to", "deadline", "risk", "owner", "beneficiary_impact"],
            },
        }
    },
    "required": ["obligations"],
}
SYSTEM = (
    "أنت محلل التزام تنظيمي في قطاع التأمين بالمملكة العربية السعودية. تقرأ مادة واحدة من نص تنظيمي "
    "وتستخرج أهم الالتزامات القابلة للتنفيذ المفروضة على الجهات المرخصة.\n"
    "القواعد:\n"
    "1) أعد التزامين كحد أقصى (الأهم أولاً). التعريفات والمواد الموجهة للجهة الرقابية فقط: أعد قائمة فارغة.\n"
    "2) title: عنوان عربي قصير لا يتجاوز 6 كلمات (مثال: تسوية مطالبات الأفراد خلال 15 يوماً).\n"
    "3) quote: انسخ من نص المادة جملة متصلة كما هي حرفياً، من 8 إلى 25 كلمة، دون أي تغيير أو تلخيص أو إضافة.\n"
    "4) deadline: المهلة كما وردت (مثال: خلال 15 يوماً) أو \"مستمر\".\n"
    "5) risk: high إذا مس حقوق المؤمن لهم أو المستفيدين أو كان له مهلة نظامية، medium للإجراءات الداخلية، low للتوثيق.\n"
    "6) owner: المطالبات وتسويتها -> إدارة المطالبات؛ الشكاوى والتواصل مع العملاء -> إدارة الشكاوى وخدمة العملاء؛ "
    "وثائق التأمين والأسعار والإلغاء والتجديد -> إدارة الاكتتاب والمنتجات؛ رد المبالغ -> المالية؛ "
    "الإشعار للجهة الرقابية والمراقب النظامي -> إدارة الالتزام؛ البيانات والأنظمة -> تقنية المعلومات.\n"
    "7) beneficiary_impact: true إذا كان الالتزام يحمي حقوق المؤمن له أو المستفيد مباشرة.\n"
    "أعد JSON فقط."
)


def extract_article(article, source_title):
    user = "المصدر: %s\n%s\n\nنص المادة:\n%s" % (source_title, article["heading"], article["text"][:3500])
    t0 = time.time()
    err = None
    obligations = []
    for attempt in range(2):
        try:
            content, raw = chat([{"role": "system", "content": SYSTEM}, {"role": "user", "content": user}], schema=SCHEMA)
            data = json.loads(content)
            obligations = data.get("obligations", []) if isinstance(data, dict) else []
            err = None
            break
        except Exception as e:  # bad JSON or timeout -> one retry
            err = str(e)[:200]
    out = []
    for ob in obligations[:3]:  # schema asks for <=2; tolerate 3
        if not isinstance(ob, dict):
            continue
        ok, span = verify_quote(ob.get("quote", ""), article["text"])
        ob["verified"] = ok
        ob["span"] = span
        ob["reject_reason"] = None if ok else "الاقتباس غير موجود حرفياً في نص المادة"
        if not ok:
            ob["diff"] = explain_mismatch(ob.get("quote", ""), article["text"])
        out.append(ob)
    return {"index": article["index"], "heading": article["heading"], "obligations": out,
            "ms": int((time.time() - t0) * 1000), "error": err}


def text_hash(text):
    return hashlib.sha256(("v4|" + CHAT_MODEL + "|" + text.strip()).encode("utf-8")).hexdigest()[:20]


# ---------------------------------------------------------------------------
# Corpus + retrieval
# ---------------------------------------------------------------------------
CORPUS = []  # list of {id, reg_id, reg_title, heading, text, url}
EMB = {"ready": False, "vecs": None, "building": False, "error": None}
EMB_LOCK = threading.Lock()


def read_corpus_file(path):
    raw = open(path, encoding="utf-8").read()
    meta, body = {}, raw
    if "\n---\n" in raw:
        head, body = raw.split("\n---\n", 1)
        for line in head.split("\n"):
            if line.startswith("# ") and ":" in line:
                k, v = line[2:].split(":", 1)
                meta[k.strip()] = v.strip()
    return meta, body


def chunk_long(heading, text, limit=1400):
    if len(text) <= limit:
        return [(heading, text)]
    parts, buf = [], ""
    for line in text.split("\n"):
        if len(buf) + len(line) > limit and buf:
            parts.append(buf.strip()); buf = ""
        buf += line + "\n"
    if buf.strip():
        parts.append(buf.strip())
    return [(heading + (" (جزء %d)" % (i + 1) if len(parts) > 1 else ""), p) for i, p in enumerate(parts)]


def load_corpus():
    CORPUS.clear()
    for fn in sorted(os.listdir(CORPUS_DIR)):
        if not fn.endswith(".txt"):
            continue
        meta, body = read_corpus_file(os.path.join(CORPUS_DIR, fn))
        reg_id = fn[:-4]
        lines = body.split("\n")
        # first line is the document title; split the rest
        arts = split_articles("\n".join(lines[1:]))
        for a in arts:
            for h, t in chunk_long(a["heading"], a["text"]):
                CORPUS.append({"id": "%s#%d" % (reg_id, len(CORPUS)), "reg_id": reg_id, "reg_title": meta.get("title", reg_id),
                               "heading": h, "text": t, "url": meta.get("source_url", "")})


def emb_cache_path():
    return os.path.join(CACHE_DIR, "embeddings_%s.json" % EMBED_MODEL.replace(":", "_"))


def ensure_embeddings(blocking=True):
    with EMB_LOCK:
        if EMB["ready"]:
            return True
        key = hashlib.sha256("".join(c["heading"] + c["text"] for c in CORPUS).encode()).hexdigest()[:16]
        p = emb_cache_path()
        if os.path.exists(p):
            try:
                d = json.load(open(p))
                if d.get("key") == key and len(d["vecs"]) == len(CORPUS):
                    EMB["vecs"] = d["vecs"]; EMB["ready"] = True
                    return True
            except Exception:
                pass
        if not blocking:
            return False
        EMB["building"] = True
        try:
            vecs = []
            texts = [c["reg_title"] + " - " + c["heading"] + "\n" + c["text"] for c in CORPUS]
            for i in range(0, len(texts), 16):
                vecs.extend(embed(texts[i:i + 16]))
            json.dump({"key": key, "model": EMBED_MODEL, "vecs": vecs}, open(p, "w"))
            EMB["vecs"] = vecs; EMB["ready"] = True; EMB["error"] = None
            return True
        except Exception as e:
            EMB["error"] = str(e)[:200]
            return False
        finally:
            EMB["building"] = False


def cosine(a, b):
    s = sum(x * y for x, y in zip(a, b))
    na = math.sqrt(sum(x * x for x in a)); nb = math.sqrt(sum(y * y for y in b))
    return s / (na * nb + 1e-9)


def keyword_search(q, k=5):
    qt = set(w for w in normalize(q).split() if len(w) > 2)
    scored = []
    for i, c in enumerate(CORPUS):
        ct = normalize(c["text"])
        s = sum(1 for w in qt if w in ct)
        if s:
            scored.append((s / (len(qt) or 1), i))
    scored.sort(reverse=True)
    return scored[:k]


ASK_SYSTEM = (
    "أنت مساعد \"اعرف حقوقك\" لحملة وثائق التأمين في السعودية. أجب باللغة العربية الفصحى المبسطة فقط، "
    "واعتمد حصراً على المواد النظامية المرفقة. لا تخترع أرقاماً أو مدداً غير موجودة في المواد. "
    "اذكر المدد النظامية بدقة كما وردت حرفياً (أيام أو أيام عمل)، واذكر بعد كل معلومة رقم المادة المصدر بين معقوفين مثل [1] أو [2] حسب ترقيم المواد المرفقة، ولا تنسب معلومة لمادة لم ترد فيها. "
    "استخدم كل المواد ذات الصلة واذكر كل المدد النظامية المتعلقة بالسؤال (مثلاً مدة الشركة ومدة الإشعار). "
    "إذا تناولت المواد موضوع السؤال ولو جزئياً فأجب منها ولا ترفض. "
    "فقط إذا كانت المواد لا علاقة لها بالسؤال إطلاقاً قل: لم أجد نصاً نظامياً ينطبق على سؤالك ضمن المصادر المتاحة. "
    "اختم بخطوة عملية واحدة يمكن للمؤمن له اتخاذها (مثل تقديم شكوى للشركة ثم التصعيد). "
    "اجعل الإجابة في حدود 120 كلمة."
)
DISCLAIMER = "هذه المعلومات للتوعية فقط وليست استشارة قانونية. راجع شركة التأمين أو هيئة التأمين للتأكد."
MIN_SCORE = float(os.environ.get("HAWKMA_MIN_SCORE", "0.45"))


UNITS = {"واحد": 1, "واحده": 1, "اثنين": 2, "اثنان": 2, "ثلاث": 3, "ثلاثه": 3, "اربع": 4, "اربعه": 4, "خمس": 5, "خمسه": 5,
         "ست": 6, "سته": 6, "سبع": 7, "سبعه": 7, "ثماني": 8, "ثمانيه": 8, "ثمان": 8, "تسع": 9, "تسعه": 9}
TENS = {"عشرين": 20, "عشرون": 20, "ثلاثين": 30, "ثلاثون": 30, "اربعين": 40, "اربعون": 40, "خمسين": 50, "خمسون": 50,
        "ستين": 60, "ستون": 60, "سبعين": 70, "تسعين": 90}


def numbers_in(text):
    """All numbers in a text, from digits and common Arabic number words (normalised)."""
    n = normalize(text)
    found = set(int(x) for x in re.findall(r"\d+", n))
    words = n.split()
    for i, w in enumerate(words):
        nxt = words[i + 1] if i + 1 < len(words) else ""
        if w in ("عشره", "عشر") :
            found.add(10)
        if w in UNITS:
            found.add(UNITS[w])
            if nxt in ("عشر", "عشره"):
                found.add(UNITS[w] + 10)
            if nxt.startswith("و") and nxt[1:] in TENS:
                found.add(UNITS[w] + TENS[nxt[1:]])
        if w in TENS:
            found.add(TENS[w])
        if w in ("اسبوع", "الاسبوع"):
            found.add(7)
    return found


_U = "(واحد|اثنين|ثلاث|ثلاثة|أربع|أربعة|خمس|خمسة|ست|ستة|سبع|سبعة|ثماني|ثمانية|تسع|تسعة)"
_T = "(عشرين|ثلاثين|أربعين|خمسين|ستين|سبعين|تسعين)"


def annotate_numbers(text):
    """Context-only helper: 'خمسة وأربعين يوماً' -> 'خمسة وأربعين (45) يوماً' so a small model copies digits correctly."""
    def val(phrase):
        nums = sorted(numbers_in(phrase))
        return max(nums) if nums else None
    def rep(m):
        v = val(m.group(0))
        return "%s (%d)" % (m.group(0), v) if v else m.group(0)
    pat = re.compile(r"%s\s+و%s|%s\s+عشر[ةه]?|%s|عشرة" % (_U, _T, _U, _T))
    return pat.sub(rep, text)


def unsupported_numbers(answer, sources):
    src = set()
    for s in sources:
        src |= numbers_in(s["text"])
    ans = re.sub(r"\[[\d,\s،]+\]", " ", answer)  # drop citation markers like [1] or [2, 3]
    return sorted(x for x in numbers_in(ans) if x not in src and x > 3)


def answer_question(q):
    t0 = time.time()
    st = ollama_status()
    mode = "rag"
    hits = []
    if st["embed_ready"] and ensure_embeddings():
        qv = embed([q])[0]
        sims = sorted(((cosine(qv, v), i) for i, v in enumerate(EMB["vecs"])), reverse=True)[:5]
        hits = sims
    else:
        mode = "keyword"
        hits = keyword_search(q)
    sources = [{"reg_title": CORPUS[i]["reg_title"], "heading": CORPUS[i]["heading"], "text": CORPUS[i]["text"],
                "url": CORPUS[i]["url"], "score": round(s, 3)} for s, i in hits]
    weak = (not hits) or (mode == "rag" and hits[0][0] < MIN_SCORE)
    if weak:
        return {"answer": "لم أجد نصاً نظامياً ينطبق على سؤالك بشكل كافٍ ضمن المصادر المتاحة لدي. يمكنك التواصل مع شركة التأمين أو تقديم شكوى لهيئة التأمين.",
                "sources": sources[:3], "weak": True, "mode": mode, "disclaimer": DISCLAIMER, "ms": int((time.time() - t0) * 1000)}
    if not st["chat_ready"]:
        return {"answer": "النموذج اللغوي غير متاح حالياً (وضع عدم الاتصال). هذه أقرب المواد النظامية لسؤالك:",
                "sources": sources, "weak": False, "mode": mode + "-only", "disclaimer": DISCLAIMER, "ms": int((time.time() - t0) * 1000)}
    ctx = "\n\n".join("[%d] %s - %s\n%s" % (n + 1, s["reg_title"], s["heading"], annotate_numbers(s["text"][:1400])) for n, s in enumerate(sources))
    msgs = [{"role": "system", "content": ASK_SYSTEM},
            {"role": "user", "content": "المواد النظامية:\n%s\n\nسؤال المؤمن له: %s" % (ctx, q)}]
    content, raw = chat(msgs, num_predict=450)
    bad = unsupported_numbers(content, sources)
    retried = False
    if bad:  # number guard: every number in the answer must exist in the retrieved articles
        retried = True
        msgs += [{"role": "assistant", "content": content},
                 {"role": "user", "content": "الأرقام %s غير موجودة في المواد المرفقة. أعد كتابة الإجابة واستخدم فقط المدد والأرقام الواردة نصاً في المواد." % "، ".join(map(str, bad))}]
        content, raw = chat(msgs, num_predict=450)
        bad = unsupported_numbers(content, sources)
    return {"answer": content.strip(), "sources": sources, "weak": False, "mode": mode, "disclaimer": DISCLAIMER,
            "number_check": {"ok": not bad, "unsupported": bad, "retried": retried},
            "ms": int((time.time() - t0) * 1000)}


# ---------------------------------------------------------------------------
# Samples
# ---------------------------------------------------------------------------
SAMPLE_META = {
    "sample_claims_complaints": {"title": "مقتطف: اللائحة التنفيذية لنظام مراقبة شركات التأمين التعاوني (المطالبات والشكاوى والإلغاء)",
                                 "title_en": "Excerpt: Implementing Regulations of the Cooperative Insurance Companies Control Law (claims, complaints, cancellation)",
                                 "source": "ia_implementing_regulations"},
    "sample_motor_claims": {"title": "مقتطف: الوثيقة الموحدة للتأمين الإلزامي على المركبات (تسوية المطالبات والإلغاء)",
                            "title_en": "Excerpt: Unified Compulsory Motor Insurance Policy (claims settlement, cancellation)",
                            "source": "ia_motor_compulsory_unified_policy"},
}


def list_samples():
    out = []
    for sid, meta in SAMPLE_META.items():
        p = os.path.join(SAMPLES_DIR, sid + ".txt")
        if os.path.exists(p):
            txt = open(p, encoding="utf-8").read()
            out.append(dict(meta, id=sid, text=txt, articles=len(split_articles(txt))))
    return out


# ---------------------------------------------------------------------------
# HTTP
# ---------------------------------------------------------------------------
class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *a, **kw):
        super().__init__(*a, directory=ROOT, **kw)

    def log_message(self, fmt, *args):
        sys.stderr.write("[%s] %s\n" % (time.strftime("%H:%M:%S"), fmt % args))

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def _json(self, obj, code=200):
        b = json.dumps(obj, ensure_ascii=False).encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(b)))
        self.end_headers()
        self.wfile.write(b)

    def _body(self):
        n = int(self.headers.get("Content-Length") or 0)
        raw = self.rfile.read(n) if n else b"{}"
        try:
            return json.loads(raw.decode("utf-8"))
        except Exception:
            return {}

    def do_GET(self):
        path = self.path.split("?")[0]
        if path == "/api/health":
            st = ollama_status()
            st.update({"ok": True, "corpus_articles": len(CORPUS), "embeddings_ready": EMB["ready"] or ensure_embeddings(blocking=False),
                       "embeddings_building": EMB["building"], "port": PORT})
            return self._json(st)
        if path == "/api/samples":
            return self._json({"samples": list_samples()})
        if path == "/api/corpus":
            return self._json({"articles": CORPUS})
        if path.startswith("/data/cache") or path.endswith(".py") or "/." in path:
            return self._json({"error": "not found"}, 404)
        return super().do_GET()

    def do_POST(self):
        path = self.path.split("?")[0]
        if path == "/api/extract":
            return self.handle_extract(self._body())
        if path == "/api/verify":
            body = self._body()
            ok, span = verify_quote(body.get("quote", ""), body.get("text", ""))
            out = {"verified": ok, "span": span}
            if not ok:
                out["diff"] = explain_mismatch(body.get("quote", ""), body.get("text", ""))
            return self._json(out)
        if path == "/api/ask":
            body = self._body()
            q = (body.get("q") or "").strip()[:500]
            if not q:
                return self._json({"error": "empty question"}, 400)
            try:
                return self._json(answer_question(q))
            except Exception as e:
                return self._json({"error": str(e)[:300]}, 500)
        return self._json({"error": "not found"}, 404)

    def _emit(self, obj):
        self.wfile.write((json.dumps(obj, ensure_ascii=False) + "\n").encode("utf-8"))
        self.wfile.flush()

    def handle_extract(self, body):
        sid = body.get("sample_id")
        text = body.get("text") or ""
        title = body.get("title") or "نص ملصق"
        if sid:
            p = os.path.join(SAMPLES_DIR, os.path.basename(sid) + ".txt")
            if not os.path.exists(p):
                return self._json({"error": "unknown sample"}, 404)
            text = open(p, encoding="utf-8").read()
            title = SAMPLE_META.get(sid, {}).get("title", sid)
        text = text[:60000]
        if len(text.strip()) < 40:
            return self._json({"error": "النص قصير جداً"}, 400)
        force = bool(body.get("force"))
        arts = split_articles(text)
        h = text_hash(text)
        cache_p = os.path.join(CACHE_DIR, "extract_%s.json" % h)
        st = ollama_status()

        self.send_response(200)
        self.send_header("Content-Type", "application/x-ndjson; charset=utf-8")
        self.send_header("X-Accel-Buffering", "no")
        self.end_headers()

        def replay(path, mode):
            d = json.load(open(path, encoding="utf-8"))
            self._emit({"type": "start", "mode": mode, "hash": h, "title": title, "articles": d["articles"], "model": d.get("model")})
            for r in d["results"]:
                art = d["articles"][r["index"]]
                for ob in r.get("obligations", []):
                    if not ob.get("verified") and "diff" not in ob:
                        ob["diff"] = explain_mismatch(ob.get("quote", ""), art["text"])
                self._emit(dict(r, type="article"))
                time.sleep(0.15)
            self._emit({"type": "done", "mode": mode, "stats": d["stats"]})

        try:
            if os.path.exists(cache_p) and not force:
                return replay(cache_p, "cache")
            if not st["chat_ready"]:
                pre = os.path.join(PRECOMP_DIR, (os.path.basename(sid) if sid else "none") + ".json")
                if sid and os.path.exists(pre):
                    return replay(pre, "precomputed")
                if os.path.exists(cache_p):
                    return replay(cache_p, "cache")
                self._emit({"type": "error", "message": "النموذج المحلي غير متاح ولا توجد نتائج محفوظة لهذا النص"})
                return
            self._emit({"type": "start", "mode": "live", "hash": h, "title": title, "articles": arts, "model": CHAT_MODEL})
            t0 = time.time()
            results = [None] * len(arts)
            with ThreadPoolExecutor(max_workers=PARALLEL) as ex:
                futs = {ex.submit(extract_article, a, title): a["index"] for a in arts}
                from concurrent.futures import as_completed
                for f in as_completed(futs):
                    r = f.result()
                    results[r["index"]] = r
                    self._emit(dict(r, type="article"))
            obs = [o for r in results for o in r["obligations"]]
            stats = {"articles": len(arts), "obligations": len(obs), "verified": sum(1 for o in obs if o["verified"]),
                     "rejected": sum(1 for o in obs if not o["verified"]), "seconds": round(time.time() - t0, 1),
                     "model": CHAT_MODEL, "parallel": PARALLEL, "at": time.strftime("%Y-%m-%d %H:%M:%S")}
            json.dump({"articles": arts, "results": results, "stats": stats, "model": CHAT_MODEL, "title": title},
                      open(cache_p, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
            self._emit({"type": "done", "mode": "live", "stats": stats})
        except (BrokenPipeError, ConnectionResetError):
            pass
        except Exception as e:
            try:
                self._emit({"type": "error", "message": str(e)[:300]})
            except Exception:
                pass


def main():
    load_corpus()
    print("Hawkma insurance prototype: %d corpus chunks loaded" % len(CORPUS), flush=True)
    st = ollama_status()
    print("Ollama:", "reachable" if st["reachable"] else "NOT reachable", "| chat:", st["chat_ready"], "| embed:", st["embed_ready"], flush=True)
    if st["embed_ready"]:
        threading.Thread(target=ensure_embeddings, daemon=True).start()
    srv = ThreadingHTTPServer((HOST, PORT), Handler)
    srv.daemon_threads = True
    print("Serving on http://%s:%d" % (HOST, PORT), flush=True)
    try:
        srv.serve_forever()
    except KeyboardInterrupt:
        pass


if __name__ == "__main__":
    main()
