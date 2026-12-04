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
- **Licensed market**: all 191 entities on the Insurance Authority's licensed companies register (19 November 2026 edition), with licence expiry in Gregorian and Hijri and a computed licence status
- **Article 76 watch**: the 11 licence-withdrawal grounds of the Implementing Regulations, Art. 76(1), as live monitored conditions with official English and Arabic text
- **Arabic first**: the interface opens in Arabic with a right-to-left layout and switches to English in one click; dates show Gregorian and Hijri together. Rule text stays in its official English where no official Arabic is loaded
- **Three sign-in profiles**: Insurer (Nuqta Insurtech, fictional), Reinsurer (Thabat Re, fictional) and Insurance Authority, with demo credentials filled in and one-click switching from the sidebar
- **Register reconciliation** (Authority profile): defects in the published register file, such as expired licences still listed, Hijri dates in a Gregorian column, unreadable cells and the missing status column, with an offline CSV export
- **Counterparty check** (Reinsurer profile): cedants, retrocessionaires and reinsurance brokers checked against the register before binding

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
| `index.html` | The prototype |
| `hawkma-data.js` | Obligations from the Insurtech Rules and Implementing Regulations (official text), the IA licensed register, Article 76 grounds, and mock company data |
| `support.js` | Runtime helpers |
| `_ds/` | Design-system bundle (tokens, styles) |

## Status

Prototype, not an MVP. It demonstrates the mechanism on sample data. Extraction
accuracy has not been reviewed by an independent compliance professional, and
that review is the next step rather than a claim made here.

## Team

Rand Al-Kharashi · Zahra AlHaddad · Yusuf Nasser · Faisal Alshammari
