# حوكمتك Hawkma · نموذج امتثال شركات التأمين (برمجان التأمين)

**بالعربية باختصار:** حوكمتك يحوّل لوائح هيئة التأمين إلى سجل التزامات: لكل التزام مالك وموعد ودليل ومخاطرة، مع **اقتباس حرفي يتحقق منه الكود** من نص المادة. الذكاء الاصطناعي يقترح، وموظف الالتزام يعتمد. ونفس النصوص تصل للمؤمَّن له في «اعرف حقوقك» مع رقم المادة والخطوة التالية.

**In English:** Hawkma turns Insurance Authority (IA) regulations into an obligation register. A model proposes obligations per article; code checks every quote literally against the source article and rejects anything that is not there. A human approves. The same texts power a plain-language "Know your rights" page for policyholders.

## التشغيل / Run (العرض لا يحتاج خادماً ولا إنترنت)

```
double-click start.command          # serves the folder on http://127.0.0.1:8124 and opens the browser
# or:  python3 -m http.server 8124 --bind 127.0.0.1   then open http://127.0.0.1:8124/
# or:  open index.html directly (file://), it works without any server
```

Reset the demo state (approvals, profile, edits live in localStorage): open `http://127.0.0.1:8124/?reset`, or the ↺ button in the top bar.

## ما الحقيقي وما المُعاد عرضه / What is real vs replayed

**The front-end demo makes no backend calls.** Everything it shows comes from `app/data.js`, which `scripts/build_static.py` generates from real files in this repo:

| Part of the demo | What it really is |
|---|---|
| Regulation texts, article text, every quote | **Real, verbatim.** 3 official texts in `data/corpus/`. Every quote is located in the corpus at build time; the build fails if any is missing. |
| «قراءة تعميم جديد» (read a new circular) | **A replay of real recorded model runs**, not a live model call. Two real runs of local `qwen2.5:7b` via Ollama (`data/precomputed/`, 4 Dec 2026): 7 articles, 12 proposed, 10 verified, 2 rejected, 84 s in reality. The UI streams them article by article (about 20 to 25 s). Titles, quotes, deadlines and verdicts are exactly as the model produced them, including the two real rejections: the model **dropped «دون أي مساومة»** from the motor settlement quote, and **invented wording** («وقوم برد») in the motor refund quote. |
| Quote guard box («جرّب حارس الاقتباس») | **Real logic running in the browser**: Arabic normalisation (tashkeel, tatweel, alef/ya/ta-marbuta forms, Arabic-Indic digits, presentation forms) + literal containment + word diff. Same rules as `server.py`. |
| Approve → register | Real dedupe: a verified quote already in the register is linked, not duplicated (6 of 10 in the replay); new ones get a new ID. |
| «اعرف حقوقك» (Know your rights) | **8 prepared answers** (`data/qa_answers.json`). Every quote is verbatim from the corpus and every number in each Arabic and English answer is checked against its cited quotes at build time. Free-typed questions are matched to the closest prepared question by keyword overlap; anything else gets a polite "this demo covers these topics". |
| Onboarding questionnaire | Real rule-based filter over the register (`applicability` in `data/register_seed.json`): licence type, lines of business, digital sales and outsourcing decide applies / needs judgement / excluded, with a reason for each. |
| The live engine | Exists in `server.py` (stdlib + Ollama: per-article extraction with JSON schema, quote verification, bge-m3 retrieval, number guard). **The front end does not call it.** Run it separately with `python3 server.py` (port 8123) if you want to show it. |

**Sample / fictional:** the insurer «مظلة للتأمين التعاوني / Mithalla Cooperative Insurance» (checked absent from the IA licensed-companies list), its people, owners, due dates, statuses and evidence names; the regulator view's other insurers «(ب)…(و)» are placeholders with illustrative statuses; the "what policyholders ask" percentages are illustrative.

**Counts** are all derived from one list (register seed + approvals): 40 obligations in the seed; with Mithalla's profile 34 apply (3 need judgement) and 6 are excluded; approving the replayed circular adds 4 new ones (44 total, 38 apply) and links 6 to existing items.

### Corrections made to the recorded Q&A
The recorded model answers (`docs/runs/ask_test.txt`) were used where correct and fixed where wrong:
- The claim-deadline answer said **54** days and cited the motor policy and Market Code; the 15/45-day deadlines come from **Implementing Regulations Art. 44** (15 days for individuals, +15 with notice, 45 for companies). Fixed and cited.
- Answers sent complainants to «ساما تهتم». Insurance complaints moved to the **Insurance Authority** on 23 Nov 2023. The next step now points to the IA e-service **«شكوى ضد شركة التأمين / Complaint against an insurance company»** on ia.gov.sa (login via Nafath; the form asks for your complaint number with the insurer) and the IA toll-free number **800 124 0551**, both checked on ia.gov.sa on 4 Dec 2026. Disputes go to the Insurance Disputes and Violations Committees.
- Quotes stay verbatim, so some still say «ساما تهتم» or «المؤسسة»; the UI adds a small note that the text was issued by SAMA before supervision moved to the IA.
- The phone number and the ia.gov.sa channel are not in the regulation corpus; they sit in the fixed "next step" block, outside the number-checked answer text.

## Sources
Fetched 4 Dec 2026. The SAMA rulebook no longer serves the Arabic insurance texts, so the Arabic HTML came from the Internet Archive snapshot of the official rulebook page; official PDFs are on ia.gov.sa.
1. اللائحة التنفيذية لنظام مراقبة شركات التأمين التعاوني (Implementing Regulations), https://rulebook.sama.gov.sa/ar/entiresection/5899 (snapshot web.archive.org/web/20260324211524), PDF on https://www.ia.gov.sa/Regulations/
2. اللائحة التنظيمية لسلوكيات سوق التأمين (Insurance Market Code of Conduct), same snapshot; PDF https://www.ia.gov.sa/Regulations/Insurance%20Market%20Code%20of%20conduct%20Regulations.pdf
3. الوثيقة الموحدة للتأمين الإلزامي على المركبات (Unified Compulsory Motor Insurance Policy, 2023), rulebook.sama.gov.sa (snapshot web.archive.org/web/20250514161526)
4. IA complaint channel: https://www.ia.gov.sa/ar/eservices-ia/service-details/Complaint-against-an-insurance-company and https://www.ia.gov.sa/en/faqs (complaints moved from SAMA Cares to the IA on 23 Nov 2023; phone 800 124 0551).

## Measured with the live engine (Mac mini M4, 16 GB, qwen2.5:7b Q4, Ollama)
- Extraction, IR excerpt (5 articles): 58.6 s, 9 proposed, 9 verified, 0 rejected.
- Extraction, motor excerpt (2 long articles): 19.7 to 25.5 s, 3 proposed, 1 verified, 2 rejected.
- Earlier prompt on 6 articles: 17 proposed, 12 verified, 5 rejected in 96.8 s (`docs/runs/`).
- Know your rights (live): 6 to 16 s per answer; the number guard caught "54 days" (should be 45).

## Files
```
index.html                 shell (Arabic default, English toggle); loads app/style.css, app/data.js, app/app.js
app/app.js                 vanilla JS: routing, role switch, onboarding filter, register, extraction replay, quote guard,
                           regulator view, consumer "Know your rights" page, presenter path
app/data.js                GENERATED by scripts/build_static.py (do not edit)
scripts/build_register.py  builds data/register_seed.json (40 obligations + applicability); aborts if a quote is missing
scripts/build_static.py    builds app/data.js; aborts if any quote is not verbatim or any answer number is unsupported
data/qa_answers.json       prepared Know-your-rights answers (source of truth)
data/corpus/*.txt          regulation texts
data/precomputed/*.json    real recorded extraction runs (replayed by the demo)
server.py                  the live engine (unused by the front-end demo)
docs/screenshots/v2/       screenshots of the current demo at 1280x720
```
Rebuild after editing data: `python3 scripts/build_register.py && python3 scripts/build_static.py`

## Known gaps
- Extraction in the demo is a replay; only `server.py` runs the model live. Article splitting there is regex based.
- Model-proposed titles are shown as produced (one is vague: «تسوية المطالبات» for Art. 54(2)); the officer would edit them, by design.
- State lives in the browser's localStorage; no accounts, no multi-tenant, no evidence upload.
- "Listed on Tadawul" does not change applicability: listed-company governance rules are not among the 3 loaded texts.
- Free-text matching in "Know your rights" is keyword overlap over 8 topics, not semantic search.
