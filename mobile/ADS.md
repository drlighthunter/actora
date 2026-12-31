# Ad / Support Banner (Actora Mobile)

Current mobile wrapper (`mobile/www/index.html`, generated from `scripts/sync-web.mjs`) includes a **small bottom banner slot** (56px) that is non-intrusive and can be hidden for 7 days.

## Default (FOSS-safe / no tracking)
- Shows a support message: "Actora is free for IRs. Sponsor or share..."
- No AdMob SDK, no ad network calls, no tracking.
- Safe for F-Droid/IzzyOnDroid style builds.

## Play Store / App Store (AdMob) option
To monetize with Google AdMob banner ads:
1. Create AdMob account + app + banner ad unit IDs (Android/iOS).
2. Install Capacitor AdMob plugin in `mobile/`:
   - `npm install @capacitor-community/admob`
   - `npx cap sync`
3. Set real IDs in `mobile/capacitor.config.json` (replace X/Y/Z placeholders) or plugin config.
4. Replace the banner block in `mobile/scripts/sync-web.mjs` with AdMob initialization code (show bottom banner, non-intrusive, no deceptive UI).
5. Update privacy policy/store data-safety forms: disclose AdMob device identifiers, IP, ad interaction/diagnostics as applicable.
6. Keep ads small and non-deceptive. Do not place ads in a way that interferes with clinical/letter actions.

## Notes
- This repo is a Capacitor wrapper around the Actora web app.
- Apple/Google review: health/medical utility apps must be careful with ads and data disclosures.
