# IR Justify (India) — Insurance Justification Letter Generator for Interventional Radiology

A self-contained, offline, platform-agnostic web app that helps Indian Interventional Radiologists generate evidence-backed insurance / TPA prior-authorization and appeal justification letters.

## Why
Indian IRs routinely face insurance pushback for standard procedures (PAE, UAE, TARE/Y-90, TACE, varicose ablation, ablation, embolization, drains, stenting etc.) with denials like "experimental", "cosmetic", "not medically necessary", or "not standard of care". The evidence exists (CIRSE/SIR/ACR/NICE/multi-society guidelines) but assembling it per case is slow.

## What it does
- Procedure picker with built-in evidence database (40+ IR procedures) with guideline links (CIRSE, SIR, NICE, ESVS, AASLD/EASL, KDOQI etc.), evidence-strength/year tags, and common denial-rebuttal points.
- Patient/case form (no PHI leaves the browser; nothing is uploaded by the app) including India payer/admin fields (GIPSA/package mapping placeholder, pre-auth/denial ref, escalation note).
- One-click generation of a printable/copyable justification letter tailored to: insurer/TPA, pre-auth or appeal, clinical indication, failed conservative therapy, imaging/labs, urgency.
- On-demand "evidence pack" for the selected procedure: guideline links + strength/year + key talking points + ICD-10/procedure code suggestions + GIPSA package placeholder + suggested attachments checklist.
- Bilingual patient-facing handout generator (English + simple Hindi + simple Kannada) as an optional explanation sheet (not a consent form).
- India cashless denial / escalation checklist (written denial, reconsideration, GRO, IRDAI Bima Bharosa/IGMS, Insurance Ombudsman) included in the tips panel.
- Optional on-device AI assist (WebGPU, browser-local): upload a rejection letter PDF, extract text locally, and use a small open-source LLM to auto-extract key details and draft an appeal.
- Core generator works fully offline. AI assist needs a one-time model download (then cached) and a WebGPU-capable browser. No backend. No data storage.

## Run
Just open `index.html` in any modern browser (Chrome/Edge/Firefox/Safari). For best results (and PWA/service-worker caching), serve the folder over HTTP:

```bash
python3 -m http.server 8080
# then open http://localhost:8080
```

### Deploy at scale (platform-agnostic)
- Static hosting: GitHub Pages / Netlify / any S3 bucket / Nginx / Apache.
- Air-gapped angio-suite PC: copy the folder (index.html, manifest.webmanifest, sw.js, icon.svg) or the single HTML for manual-only mode. Open via a local static server once to cache; after that the app shell works offline.
- Docker (simple static serve): serve this folder with any static web server (e.g. nginx) or `python3 -m http.server`.
- Raspberry Pi / any Linux: `python3 -m http.server 8080` in this folder.

### Offline / air-gapped note
- The app shell is PWA-cached by `sw.js` after first load (same-origin).
- The on-device AI model weights (if you use AI Assist) are downloaded once and cached by the browser/WebLLM; after that AI can work offline on supported browsers. For fully air-gapped machines with no initial internet, use manual mode or a local runtime (Ollama/LM Studio/llama.cpp) and paste results.

## Optional: on-device AI assist (rejection PDF -> auto-draft)
In the app, open "AI Assist (On-device)" from the top menu.

### How it works
- PDF text extraction: uses PDF.js locally in the browser (no upload).
- AI extraction/drafting: uses WebLLM (MLC) to run a small open-source model in-browser via WebGPU.
- Model weights are downloaded once from public hosting (HuggingFace/CDN) and cached by the browser. After caching, it can work offline (browser-dependent).
- "Recommend for my device" button detects WebGPU/RAM (browser-reported) and pre-selects the best-fit model.
- No rejection letter text or PHI is sent to any server by this app.

### On-device model options (pick by device)
- SmolLM2-360M-Instruct (q4f16) ~250 MB: 2-4 GB RAM, phones/old laptops, fastest, basic extraction.
- Llama-3.2-1B-Instruct (q4f16) ~700 MB: 4-8 GB RAM, good balance.
- Qwen2.5-1.5B-Instruct (q4f16) ~1.0 GB: 8 GB RAM, strong structured extraction.
- SmolLM2-1.7B-Instruct (q4f16) ~1.0 GB: 8 GB RAM, better reasoning.
- Gemma-2-2B-it (q4f16) ~1.6 GB: 8 GB+ RAM, decent GPU recommended.
- Phi-3.5-mini-instruct (q4f16) ~2.2 GB: 8-16 GB RAM / decent GPU, best quality among these.

If WebGPU is unavailable or the device is too weak, the app falls back to heuristic extraction and you can still generate the letter manually.

### Manual local-runtime option (no browser WebGPU)
Run a local model with Ollama/LM Studio/llama.cpp and paste the rejection text. Example prompt:
"Extract insurer/TPA, patient ref, policy/claim/UHID, diagnosis, procedure mentioned, denial reason, and 3 rebuttal points from this rejection letter. Return JSON."

## Safety / compliance
- Decision-support and documentation aid only. Not medical advice. Not a payer guarantee.
- Clinician must verify clinical facts, coding, and current local payer policy (IRDAI/GIPSA/insurer-specific).
- No PHI is transmitted by the app; generation happens client-side.
- AI output may be imperfect — always review before submission.
- Guideline links point to public society pages; verify latest version before submission.

## Extend the database
Edit the `PROCEDURES` array inside `index.html`. Each entry: id, name, category, indications, denials, rebuttals, guidelines (title/org/url), codes (ICD/CPT placeholders), attachments.

## License
MIT
