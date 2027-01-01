# Ad / Support Banner (Actora Mobile)

Current mobile wrapper (`mobile/www/index.html`, generated from `scripts/sync-web.mjs`) includes a **small bottom banner slot** (56px) and tries to show an AdMob banner on native Android/iOS (Capacitor + AdMob plugin).

## Android AdMob (configured)
- App ID: ca-app-pub-2194842602094934~5521428442
- Banner ad unit ID: ca-app-pub-2194842602094934/6211839377
- Manifest includes `com.google.android.gms.ads.APPLICATION_ID`.

## iOS AdMob (partially configured)
- App ID: ca-app-pub-2194842602094934~4704984889
- Banner ad unit ID: ca-app-pub-2194842602094934/5839238625
- Info.plist includes `GADApplicationIdentifier`.

## Build/setup notes
- Requires Capacitor AdMob plugin in `mobile/`:
  - `npm install @capacitor-community/admob`
  - `npx cap sync`
- For local testing use Google test ad unit IDs before using live ads.
- Disclose AdMob data collection in Play Console Data Safety / App Store privacy labels + privacy policy.
- iOS: set ATT/tracking disclosures as required; current code calls initialize with requestTrackingAuthorization: false.

## FOSS / no-ads
- If distributing a no-ads/FOSS build, remove AdMob plugin and use only the support banner (no tracking).

## FOSS build (automated)
A FOSS-clean build (no AdMob / no Google Mobile Ads SDK) can be produced by:
- GitHub Actions workflow: `.github/workflows/build-mobile-android-foss.yml` (artifact: `actora-justifyir-android-foss`)
- Or locally:
  - `cd mobile`
  - `node scripts/prepare-foss.mjs`
  - `npm uninstall @capacitor-community/admob`
  - `npm run sync:web && npm run verify && npx cap sync android`
  - `cd android && ./gradlew assembleDebug`

The FOSS build keeps the small bottom support banner (no tracking) and falls back automatically because the AdMob plugin is absent.
