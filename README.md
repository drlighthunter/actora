# IR Justify (India) — Insurance Justification Letter Generator for Interventional Radiology

A self-contained, offline, platform-agnostic web app that helps Indian Interventional Radiologists generate evidence-backed insurance / TPA prior-authorization and appeal justification letters.

## Why
Indian IRs routinely face insurance pushback for standard procedures (PAE, UAE, TARE/Y-90, TACE, varicose ablation, ablation, embolization, drains, stenting etc.) with denials like "experimental", "cosmetic", "not medically necessary", or "not standard of care". The evidence exists (CIRSE/SIR/ACR/NICE/multi-society guidelines) but assembling it per case is slow.

## What it does
- Procedure picker with built-in evidence database (guideline links from CIRSE, SIR, ACR/others) and common denial-rebuttal points.
- Patient/case form (no PHI leaves the browser; nothing is uploaded).
- One-click generation of a printable/copyable justification letter tailored to: insurer/TPA, pre-auth or appeal, clinical indication, failed conservative therapy, imaging/labs, urgency.
- On-demand "evidence pack" for the selected procedure: guideline links + key talking points + suggested attachments checklist.
- Works fully offline after first load. No LLM calls. No backend. No data storage.

## Run
Just open `index.html` in any modern browser (Chrome/Edge/Firefox/Safari). 

### Deploy at scale (platform-agnostic)
- Static hosting: GitHub Pages / Netlify / any S3 bucket / Nginx / Apache.
- Air-gapped angio-suite PC: copy the single HTML file.
- Docker:
  ```bash
  docker build -t ir-justify .
  docker run -p 8080:80 ir-justify
  ```
- Raspberry Pi / any Linux: `python3 -m http.server 8080` in this folder.

## Safety / compliance
- Decision-support and documentation aid only. Not medical advice. Not a payer guarantee.
- Clinician must verify clinical facts, coding, and current local payer policy (IRDAI/GIPSA/insurer-specific).
- No PHI is transmitted; all generation happens client-side.
- Guideline links point to public society pages; verify latest version before submission.

## Extend the database
Edit the `PROCEDURES` array inside `index.html`. Each entry: id, name, category, indications, denials, rebuttals, guidelines (title/org/url), codes (ICD/CPT placeholders), attachments.

## License
MIT
