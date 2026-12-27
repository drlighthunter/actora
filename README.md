# IR Justify (India) — Insurance Justification Letter Generator for Interventional Radiology

A self-contained, offline, platform-agnostic web app that helps Indian Interventional Radiologists generate evidence-backed insurance / TPA prior-authorization and appeal justification letters.

**Live app (GitHub Pages):** https://drlighthunter.github.io/ir-justify-india/  
**Repo:** https://github.com/drlighthunter/ir-justify-india

## Why
Indian IRs routinely face insurance pushback for standard procedures (PAE, UAE, TARE/Y-90, TACE, varicose ablation, ablation, embolization, drains, stenting etc.) with denials like "experimental", "cosmetic", "not medically necessary", or "not standard of care". The evidence exists (CIRSE/SIR/NICE/ESVS/AASLD/EASL/KDOQI/multi-society guidelines) but assembling it per case is slow.

## What it does
- **40+ IR procedure evidence DB** with guideline links, evidence-strength/year tags, common denial reasons, and rebuttal points.
- **Case form** (no PHI leaves the browser). Includes India payer/admin fields: GIPSA/package mapping placeholder, pre-auth/denial ref, escalation note.
- **One-click letter generation** (pre-auth/cashless, appeal, reconsideration, medical necessity certificate) with clinical summary, imaging/labs, failed conservative therapy, IR rationale, urgency, evidence links, and attachments checklist.
- **Evidence pack panel**: guideline links + strength/year + ICD-10/procedure-code/GIPSA suggestions (clinician-verified placeholders) + denial rebuttals + attachments.
- **Evidence pack export (Print/PDF)**: printable bundle with letterhead, letter, guideline links, rebuttals, attachments, escalation checklist, and optional patient handout.
- **Bilingual patient handout** (English + simple Hindi + simple Kannada) — optional explanation sheet (not a consent form).
- **Cashless denial / escalation checklist (India)**: written denial, reconsideration, GRO, IRDAI Bima Bharosa/IGMS, Insurance Ombudsman.
- **Case JSON export/import**: save/load cases locally. **PHI (name/age-sex/policy/denial ref) is excluded by default**; toggle "Include identifiers in JSON export (PHI)" only when needed.
- **Letterhead saved locally** (browser localStorage only): hospital/department/contact/reg no. and optional logo image.
- **Versioned guideline DB**: app ships with embedded DB and also tries to load `guidelines-db.json` (static file) for updates when hosted online; falls back to embedded DB offline.
- **Optional on-device AI assist** (WebGPU, browser-local): upload rejection letter PDF, extract text locally, and use a small open-source LLM to auto-extract key details and draft an appeal. No rejection text/PHI is sent by the app.

## Quick usage guide

### 1) Open the app
- **Online:** https://drlighthunter.github.io/ir-justify-india/
- **Local/offline:** open `index.html` in a modern browser, or serve the folder (recommended for PWA/offline caching):
  ```bash
  python3 -m http.server 8080
  # then open http://localhost:8080
  ```

### 2) Generate a justification/appeal letter
1. **Search/select procedure** (e.g., PAE, TARE, varicose, PTBD, stroke MT).
2. Fill **case details**: letter type, date, patient (initials ok), age/sex, policy/UHID, insurer/TPA, diagnosis, ICD/procedure code, clinical summary, imaging/labs, failed conservative/alternatives, IR rationale, urgency, treating doctor/hospital.
3. (For appeal) pick **denial reason** and/or paste insurer wording.
4. (Optional) fill **India payer/admin fields**: GIPSA/package mapping, pre-auth/denial ref, escalation note.
5. For emergencies, use **Emergency/retrospective fast-fill** and add procedure/admission date-time + intimation/ref.
6. Click **Generate letter**.
7. Use **Copy letter** or **Print / Save PDF** (or **Print letter only**).

### 3) Use the evidence pack
- The right panel shows guideline links (with strength/year), code suggestions, denial rebuttals, attachments, and India escalation checklist.
- Click **Export evidence pack (print/PDF)** to create a printable bundle (letter + evidence + checklist + handout). Use browser **Print -> Save as PDF**.

### 4) Patient handout (optional)
- Click **Generate patient handout (EN/HI/KN)** for a simple explanation in English/Hindi/Kannada.
- Review/edit for the actual case. **Not a consent form.**

### 5) Save/load cases (local JSON) + draft
- **Export case JSON**: saves a local `.json` file. By default excludes patient identifiers (PHI).
- **Import case JSON**: loads a previously saved case into the form.
- **Save draft locally / Restore draft**: quick localStorage draft for interrupted workflows (shared PC warning: clear after use).
- **Clear all case/PHI data**: clears form, draft, rejection text, and saved letterhead/logo from this browser.

### 6) Letterhead (local only)
- Paste hospital/department/contact/reg no. in the letterhead box and optionally upload a logo.
- Click **Save letterhead** (stored in browser localStorage only). **Load/Clear letterhead** as needed.
- Letterhead appears in the evidence-pack print/PDF bundle.

### 7) Optional: on-device AI assist (rejection PDF -> auto-draft)
Use this only on a WebGPU-capable browser (recent Chrome/Edge recommended). **First use is online setup** (downloads PDF.js/model runtime + model weights; cached afterward). No case text is uploaded by the app.

1. Click **Recommend for my device** (detects WebGPU/RAM where available).
2. Select a model and click **Download / Load model** (first time downloads weights; then cached by browser/WebLLM).
3. Upload rejection letter PDF and click **1) Extract text from PDF** (local PDF.js extraction).
4. Click **2) AI extract details & auto-draft appeal**.
5. Review extracted fields and generated draft carefully before use.

**On-device model options (pick by device)**
- `SmolLM2-360M-Instruct (q4f16)` ~250 MB: 2-4 GB RAM, phones/old laptops, fastest, basic extraction.
- `Llama-3.2-1B-Instruct (q4f16)` ~700 MB: 4-8 GB RAM, good balance.
- `Qwen2.5-1.5B-Instruct (q4f16)` ~1.0 GB: 8 GB RAM, strong structured extraction.
- `SmolLM2-1.7B-Instruct (q4f16)` ~1.0 GB: 8 GB RAM, better reasoning.
- `Gemma-2-2b-it (q4f16)` ~1.6 GB: 8 GB+ RAM, decent GPU recommended.
- `Phi-3.5-mini-instruct (q4f16)` ~2.2 GB: 8-16 GB RAM / decent GPU, best quality among these.

If WebGPU is unavailable or the device is too weak, use manual mode (core generator works fully without AI).

### Manual local-runtime option (no browser WebGPU)
Run a local model with Ollama/LM Studio/llama.cpp and paste the rejection text. Example prompt:
```text
Extract insurer/TPA, patient ref, policy/claim/UHID, diagnosis, procedure mentioned, denial reason, and 3 rebuttal points from this rejection letter. Return JSON.
```

## Deploy / install

### GitHub Pages (recommended)
- Host the folder on GitHub Pages. The app loads `guidelines-db.json` when available (versioned DB updates) and falls back to the embedded DB offline.

### PWA / offline (angio-suite tablets & PCs)
- Serve the folder over HTTP once, open in Chrome/Edge, then install as app ("Install app" / Add to Home Screen).
- Service worker caches the app shell (`index.html`, manifest, icon, README, `guidelines-db.json`) after first load.
- On-device AI model weights (if used) are cached by browser/WebLLM; first download needs internet.

### Air-gapped PC
- Copy the folder to the PC. Open `index.html` directly for manual-only mode, or run a local static server for full PWA/SW caching.
- For fully air-gapped use, skip browser AI model download and use manual mode or a local runtime.

### Docker / LAN
```bash
# LAN
python3 -m http.server 8080

# Docker (static serve)
docker run --rm -p 8080:80 -v "$PWD":/usr/share/nginx/html:ro nginx:alpine
```

## Updating the guideline DB
- `guidelines-db.json` is the versioned static DB file (used when hosted). 
- The app also contains an embedded DB fallback, so it works offline even if JSON fetch fails.
- To update DB for a new release: update procedures in `index.html` (embedded source) and regenerate `guidelines-db.json` (same schema: `{version, updated, count, procedures:[...]}`), then deploy.

## Safety / compliance
- **Documentation aid only. Not medical advice. Not a payer guarantee.**
- Clinician must verify clinical facts, coding, package mapping, and current insurer/IRDAI/GIPSA policy.
- Verify guideline versions/links before submission; attach full guideline PDFs/citations as needed.
- No PHI is uploaded by the app. Avoid entering unnecessary identifiers; JSON export excludes identifiers by default.
- For emergencies, mark as emergency/life-or-limb-saving and follow hospital/insurer retrospective authorization process.

## License
MIT (see `LICENSE`).
