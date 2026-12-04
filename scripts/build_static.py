#!/usr/bin/env python3
"""Build app/data.js: everything the front-end-only demo needs, from real files.

Inputs (all real, in the repo):
  data/register_seed.json            40 obligations, quotes verified by scripts/build_register.py
  data/precomputed/*.json            two REAL recorded extraction runs (qwen2.5:7b via Ollama)
  data/qa_answers.json               prepared 'Know your rights' answers with cited quotes
  data/corpus/*.txt                  the three verbatim regulation texts

Checks (the build aborts on any failure):
  * every register quote and every Q&A quote is found verbatim (after Arabic normalisation) in the
    corpus; the ORIGINAL span is copied out, so the UI shows source text, never our retyping;
  * every number in every Q&A answer appears in that answer's cited quotes;
  * recorded verified quotes still verify; recorded rejected quotes still fail.

Output: app/data.js  (window.HAWKMA = {...}); loads over http:// and file:// with no server.
"""
import json, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, ROOT)
import server  # noqa: E402  (only its pure functions: corpus loader, normaliser, verifier)

server.load_corpus()
C = server.CORPUS
REG_META = {}
for fn in sorted(os.listdir(server.CORPUS_DIR)):
    if fn.endswith(".txt"):
        meta, _ = server.read_corpus_file(os.path.join(server.CORPUS_DIR, fn))
        REG_META[fn[:-4]] = meta
SHORT = {"ia_implementing_regulations": "IR", "ia_market_code_of_conduct": "MCC", "ia_motor_compulsory_unified_policy": "MTPL"}
EN = {"ia_implementing_regulations": "Implementing Regulations of the Cooperative Insurance Companies Control Law",
      "ia_market_code_of_conduct": "Insurance Market Code of Conduct Regulation",
      "ia_motor_compulsory_unified_policy": "Unified Compulsory Motor Insurance Policy"}
errors = []


def base_heading(h):
    return h.split(" (جزء")[0]


def locate(reg, quote):
    for c in C:
        if c["reg_id"] != reg:
            continue
        ok, span = server.verify_quote(quote, c["text"])
        if ok:
            return c, span
    return None, None


# ---- numbers check (digits + Arabic number words; strips ب/ل/و/ف prefixes like «بعشرين») ----
def numbers(text):
    found = set(server.numbers_in(text))
    words = server.normalize(text).split()
    known = set(server.UNITS) | set(server.TENS) | {"عشر", "عشره"}
    # «وخمسه واربعين» -> «خمسه واربعين» (keep the و on the tens word, server.numbers_in needs it); «بعشرين» -> «عشرين»
    stripped = [w[1:] if len(w) > 3 and ((w[0] in "بلف" and w[1:] in known) or (w[0] == "و" and w[1:] in server.UNITS)) else w
                for w in words]
    return found | server.numbers_in(" ".join(stripped))


def original_phrase(norm_phrase, text):
    n, m = server.normalize_with_map(text)
    pos = n.find(norm_phrase)
    if pos < 0:
        return norm_phrase
    return text[m[pos]:m[pos + len(norm_phrase) - 1] + 1]


# ---- register ----
seed = json.load(open(os.path.join(server.DATA, "register_seed.json"), encoding="utf-8"))
register = []
for o in seed["obligations"]:
    c, span = locate(o["reg_id"], o["quote"])
    if not c:
        errors.append("register quote not found: " + o["id"]); continue
    r = dict(o)
    r["article_text"] = c["text"]
    r["span"] = span
    r["article"] = base_heading(c["heading"])
    register.append(r)

# ---- extraction replay: two real recorded runs, interleaved into one bundle ----
runs = {}
for key in ("sample_claims_complaints", "sample_motor_claims"):
    runs[key] = json.load(open(os.path.join(server.DATA, "precomputed", key + ".json"), encoding="utf-8"))
REG_OF_RUN = {"sample_claims_complaints": "ia_implementing_regulations", "sample_motor_claims": "ia_motor_compulsory_unified_policy"}
ORDER = [("sample_claims_complaints", 0), ("sample_claims_complaints", 1), ("sample_motor_claims", 0),
         ("sample_claims_complaints", 2), ("sample_claims_complaints", 3), ("sample_motor_claims", 1),
         ("sample_claims_complaints", 4)]
ex_articles = []
for key, idx in ORDER:
    run = runs[key]
    art = run["articles"][idx]
    res = [r for r in run["results"] if r["index"] == idx][0]
    obs = []
    for o in res["obligations"]:
        ok, span = server.verify_quote(o["quote"], art["text"])
        if ok != bool(o["verified"]):
            errors.append("recorded verdict changed: %s / %s" % (art["heading"], o["title"]))
        d = {k: o[k] for k in ("title", "quote", "deadline", "risk", "owner", "beneficiary_impact")}
        d["verified"] = ok
        d["span"] = span
        if not ok:
            dd = server.explain_mismatch(o["quote"], art["text"])
            # show the phrases as they are written (with hamza/ta marbuta), not in normalised form
            d["diff"] = {"missing": [original_phrase(w, art["text"]) for w in dd["missing"]],
                         "added": [original_phrase(w, o["quote"]) for w in dd["added"]]}
        obs.append(d)
    ex_articles.append({"reg": REG_OF_RUN[key], "heading": art["heading"], "text": art["text"],
                        "recorded_ms": res["ms"], "obligations": obs})
extraction = {
    "title_ar": "تعميم: مدد المطالبات والشكاوى والإلغاء",
    "title_en": "Circular: claims, complaints and cancellation deadlines",
    "note_ar": "مقتطفات حرفية من اللائحة التنفيذية والوثيقة الموحدة للمركبات",
    "note_en": "Verbatim excerpts from the Implementing Regulations and the Unified Motor Policy",
    "model": runs["sample_claims_complaints"]["model"],
    "recorded": [{"title": r["title"], "at": r["stats"]["at"], "seconds": r["stats"]["seconds"],
                  "articles": r["stats"]["articles"], "proposed": r["stats"]["obligations"],
                  "verified": r["stats"]["verified"], "rejected": r["stats"]["rejected"]} for r in runs.values()],
    "articles": ex_articles,
}

# ---- Know your rights ----
qa = json.load(open(os.path.join(server.DATA, "qa_answers.json"), encoding="utf-8"))
qa_items = []
for it in qa["items"]:
    srcs, src_nums = [], set()
    for s in it["sources"]:
        c, span = locate(s["reg"], s["quote"])
        if not c or not span:
            errors.append("QA quote not found: %s / %s" % (it["id"], s["quote"][:40])); continue
        verbatim = c["text"][span[0]:span[1]]
        src_nums |= numbers(verbatim)
        srcs.append({"reg": s["reg"], "article": base_heading(c["heading"]), "quote": verbatim,
                     "sama_note": ("ساما" in verbatim or "المؤسسة" in verbatim)})
    bad = sorted(x for x in numbers(it["answer_ar"]) if x not in src_nums)
    if bad:
        errors.append("QA %s: numbers not in cited quotes: %s" % (it["id"], bad))
    en_bad = sorted(int(x) for x in re.findall(r"\d+", it["answer_en"]) if int(x) not in src_nums)
    if en_bad:
        errors.append("QA %s (en): numbers not in cited quotes: %s" % (it["id"], en_bad))
    q = {k: it[k] for k in ("id", "q_ar", "q_en", "icon", "answer_ar", "answer_en", "tip_ar", "tip_en", "complaint")}
    q["keywords"] = [server.normalize(k) for k in it["keywords"]]
    q["sources"] = srcs
    q["numbers_checked"] = sorted(numbers(it["answer_ar"]))
    qa_items.append(q)

if errors:
    print("BUILD FAILED:\n  " + "\n  ".join(errors)); sys.exit(1)

articles = {(c["reg_id"], base_heading(c["heading"])) for c in C}
out = {
    "generated": seed["generated"],
    "entity": seed["entity"],
    "regs": {k: {"ar": REG_META[k].get("title", k), "en": EN[k], "short": SHORT[k], "issuer": REG_META[k].get("issuer", ""),
                 "url": REG_META[k].get("source_url", "")} for k in REG_META},
    "corpus_stats": {"texts": len(REG_META), "articles": len(articles)},
    "register": register,
    "extraction": extraction,
    "qa": qa_items,
}
os.makedirs(os.path.join(ROOT, "app"), exist_ok=True)
p = os.path.join(ROOT, "app", "data.js")
with open(p, "w", encoding="utf-8") as f:
    f.write("/* Generated by scripts/build_static.py from real repo data. Do not edit by hand. */\n")
    f.write("window.HAWKMA = " + json.dumps(out, ensure_ascii=False) + ";\n")
nq = sum(len(q["sources"]) for q in qa_items)
nr = sum(1 for a in ex_articles for o in a["obligations"] if not o["verified"])
print("OK: %d register quotes, %d Q&A quotes verified verbatim; %d Q&A answers number-checked; replay %d articles (%d rejected) -> %s (%d KB)"
      % (len(register), nq, len(qa_items), len(ex_articles), nr, p, os.path.getsize(p) // 1024))
