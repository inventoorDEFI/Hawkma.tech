# Hawkmatech — Obligation Register Prototype

Hawkmatech turns a financial regulator's own rulebook into a live obligation
register. Every requirement becomes an accountable line item carrying an owner,
a deadline, the linked procedure, the evidence required and a risk level, with a
link back to the exact clause it came from.

**Not surprised, always complied.**

## The problem

Regulatory requirements sit across a rulebook, a set of circulars, an email
thread and someone's spreadsheet. When a circular lands it touches several
procedures, several owners and a filing deadline nobody has diarised. At
inspection there is no single record showing which obligation was owned, by
whom, and what proves it was done.

## What this prototype shows

- **Compliance posture** — readiness, open obligations, deadlines and risk in one view
- **Licensing readiness** — every requirement for a licence, with status and attached evidence
- **Extraction review** — a new circular parsed into candidate obligations; nothing enters the register until a human approves it
- **Obligation register** — owner, deadline, procedure, evidence and risk on every line

## How it works

A language model with retrieval over public rulebooks. No custom model and no
training on customer data. Every extracted line traces to its source clause, and
a compliance officer signs off before anything enters the register. The model
proposes, the human disposes. This is analysis inside the regulator's framework,
not legal advice.

## Running it

Static site, no build step and no dependencies.

```
open index.html
```

Or serve the folder:

```
python3 -m http.server 8000
```

Fonts load from Google Fonts. Offline the page falls back to system fonts and
the layout is unaffected.

## Files

| Path | Purpose |
|---|---|
| `index.html` | Landing page (header, slogan, regulator logos, Sign in) |
| `app.html` | The prototype: sign-in with the insurer and reinsurer profiles |
| `hawkma-data.js` | Sample obligation and rulebook data |
| `support.js` | Runtime helpers |
| `_ds/` | Design-system bundle (tokens, styles) |

## Status

Prototype, not an MVP. It demonstrates the mechanism on sample data. Extraction
accuracy has not been reviewed by an independent compliance professional, and
that review is the next step rather than a claim made here.

## Team

Rand Al-Kharashi · Zahra AlHaddad · Yusuf Nasser · Faisal Alshammari
