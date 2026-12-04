# حوكمتك Hawkma · نموذج امتثال شركات التأمين (برمجان التأمين)

**بالعربية باختصار:** حوكمتك يقرأ لوائح هيئة التأمين ويحوّل كل مادة إلى التزام له مالك وموعد ودليل ومخاطرة، مع **اقتباس حرفي يتحقق منه الكود** من نص المادة. النموذج اللغوي يقترح، وموظف الالتزام يعتمد. يعمل بالكامل على الجهاز دون إنترنت (Ollama محلي)، ولا يُدرَّب على بيانات العملاء.

**In English:** Hawkma turns Insurance Authority (IA) regulations into a live obligation register. A local LLM proposes obligations per article; code verifies every quote literally against the source article and rejects anything that is not there. A human approves. Runs fully offline on a Mac.

## التشغيل / Run

```
double-click start.command        # or: python3 server.py
open http://127.0.0.1:8123/
```

Requirements: Python 3.9+ (stdlib only, no pip installs), Ollama with `qwen2.5:7b` and `bge-m3`:
```
brew install ollama && brew services start ollama
ollama pull qwen2.5:7b && ollama pull bge-m3
```
Without Ollama the app still runs: extraction replays saved results (clearly labelled "cached / precomputed"), and "Know your rights" falls back to keyword retrieval without a generated answer.

## ما الحقيقي وما العينة / Real vs sample

| Real (حقيقي) | Sample / fictional (عينة) |
|---|---|
| Regulation texts in `data/corpus/` (3 official texts, verbatim Arabic) | The insurer «مظلة للتأمين التعاوني / Mithalla Cooperative Insurance»: fictional; checked absent from the IA licensed-companies list (19 Nov) |
| All 35 register quotes: located in the corpus by `scripts/build_register.py`, which aborts if any quote is not found | People, owners, due dates, statuses, evidence file names, audit entries |
| Live extraction: local `qwen2.5:7b` via Ollama, JSON-schema output, quote verification in code | Regulator view: insurers (ب، ج، د...) are placeholders, statuses are generated for illustration |
| "Know your rights": bge-m3 embeddings over 168 corpus chunks, cosine top-5, Arabic answer from those chunks only, number guard | The two "sample circulars" are verbatim **excerpts** of real regulations, not new IA circulars |

Sources (fetched 4 Dec 2026; the SAMA rulebook no longer serves the Arabic insurance texts, so the Arabic HTML was taken from the Internet Archive snapshot of the official rulebook page; official PDFs are on ia.gov.sa):
1. اللائحة التنفيذية لنظام مراقبة شركات التأمين التعاوني (Implementing Regulations), https://rulebook.sama.gov.sa/ar/entiresection/5899 (snapshot web.archive.org/web/20260324211524), PDF on https://www.ia.gov.sa/Regulations/
2. اللائحة التنظيمية لسلوكيات سوق التأمين (Insurance Market Code of Conduct), same snapshot; PDF https://www.ia.gov.sa/Regulations/Insurance%20Market%20Code%20of%20conduct%20Regulations.pdf
3. الوثيقة الموحدة للتأمين الإلزامي على المركبات (Unified Compulsory Motor Insurance Policy, 2023), rulebook.sama.gov.sa (snapshot web.archive.org/web/20250514161526)

These texts were issued by SAMA (insurance supervisor until 2023) and are now administered by the Insurance Authority; they still say «المؤسسة» and refer to «ساما تهتم» because that is the verbatim text.

## الأرقام المقاسة / Measured (Mac mini M4, 16 GB, qwen2.5:7b Q4, Ollama 0.40)

- Extraction, sample 1 (5 articles of the Implementing Regulations): **58.6 s** end to end via API, **9 proposed, 9 verified, 0 rejected**. Same run through the UI: 56.9 s.
- Extraction, sample 2 (motor policy, 2 long articles): **19.7 to 25.5 s**, **3 proposed, 1 verified, 2 rejected**. Example caught: the model silently dropped «دون أي مساومة» ("without any haggling") from the settlement-deadline quote; the guard rejected it and shows the missing words.
- Earlier prompt version on 6 articles: 17 proposed, 12 verified, 5 rejected in 96.8 s (`docs/runs/`).
- Know your rights: 6 to 16 s per answer. Off-topic questions are refused by a similarity threshold. A number guard checks every number in the answer against the retrieved articles; it caught "54 days" (should be 45) during testing and is shown in the UI.
- First request after boot adds a few seconds of model load; `start.command` pre-warms the models.

## البنية / Architecture

```
index.html (vanilla JS, AR default + EN)  ──>  server.py (Python stdlib, 127.0.0.1:8123)
   ├ Dashboard / Register / Evidence / Audit      ├ GET  /api/health   Ollama + models + corpus
   ├ Live extraction (NDJSON stream)              ├ GET  /api/samples, /api/corpus
   ├ Regulator view (sample data)                 ├ POST /api/extract  split «المادة ...» -> qwen2.5:7b (JSON schema, T=0, 2 parallel)
   └ Know your rights (chat)                      │                    -> verify_quote() -> stream per article -> cache by text hash
                                                  ├ POST /api/verify   quote guard (used by "test the quote guard")
                                                  └ POST /api/ask      bge-m3 top-5 -> qwen2.5:7b answer -> number guard
data/corpus/*.txt      regulation texts (header: title, source URL)
data/samples/*.txt     bundled verbatim excerpts used as "new circulars"
data/register_seed.json  35 obligations, quotes verified at build time (scripts/build_register.py)
data/precomputed/*.json  real earlier runs, used only when Ollama is unavailable
data/cache/            extraction cache + embeddings (git-ignored)
```

Quote verification: both quote and article are normalised (tashkeel/tatweel removed, أ/إ/آ→ا, ى→ي, ة→ه, ؤ/ئ, Arabic-Indic digits→Latin, presentation forms, punctuation→space, whitespace collapsed), then literal containment is required. The matching span is mapped back to the original text for highlighting. Rejected quotes get a word-level diff (what the model dropped / added).

## Known gaps
- Article splitting is regex based («المادة» + ordinal/number, else numbered paragraphs, else chunks). Tables and scanned PDFs are not handled; paste text.
- The 7B model sometimes picks an odd `applies_to` or owner; a human approves every item by design.
- Register state (approvals, edits, uploads) lives in the browser's localStorage.
- Market Code paragraph 9 is merged into paragraph 8 by the splitter (source formatting).
