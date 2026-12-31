# Ad / Support Banner (Actora Mobile)

Current mobile wrapper (`mobile/www/index.html`, generated from `scripts/sync-web.mjs`) includes a **small bottom banner slot** (56px) and tries to show an AdMob banner on native Android.

## Android AdMob (configured)
- App ID: ca-app-pub-2194842602094934~5521428442
- Banner ad unit ID: ca-app-pub-2194842602094934/6211839377
- Placement: bottom banner (BANNER), non-intrusive, hidden by user for 7 days via Hide button.
- Manifest includes `com.google.android.gms.ads.APPLICATION_ID`.

## Build/setup notes
- Requires Capacitor AdMob plugin in `mobile/`:
  - `npm install @capacitor-community/admob`
  - `npx cap sync android`
- For local testing use Google test ad unit IDs before using live ads.
- Disclose AdMob data collection in Play Console Data Safety + privacy policy.

## FOSS / no-ads
- If distributing a no-ads/FOSS build, remove AdMob plugin and use only the support banner (no tracking).
