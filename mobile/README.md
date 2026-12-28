# Actora JustifyIR — Android & iOS

**Actora JustifyIR** · *IR pre-auth & appeal letters*

Capacitor wrapper around the existing Actora static web app (repo root
`index.html` + `guidelines-db.json`, 43 IR procedures). The web app, GitHub
Pages site and Windows desktop build are untouched; everything mobile lives
in this `mobile/` folder. Local-first / no-PHI-upload behaviour is preserved:
case data stays in on-device local storage.

- App ID: `com.drlighthunter.actora.justifyir`
- Ads: **one small anchored adaptive banner at the bottom only.** No
  interstitial, rewarded, app-open or pop-up ads — by design, per Sunil.
  Content and sticky actions reserve space above the banner; print/PDF
  output excludes it. If ads fail or consent is denied, no banner and the
  letter workflow is unaffected.

## Build / run

```bash
cd mobile
npm install
npm run icons        # regenerate PNG icons/splash from ../icon.svg (not committed)
npm run sync:web     # copy root web app -> www/ with mobile tweaks
npm run verify       # bundle sanity checks
npx cap sync         # sync www + plugins into android/ and ios/
npx cap open android # Android Studio (needs Android SDK + JDK 21)
npx cap open ios     # Xcode on a Mac (iOS cannot build/sign on Linux/Windows)
```

Icons/splash PNGs, the Gradle wrapper jar and the CapApp-SPM symlink are
**generated, not committed** (gitignored), keeping this branch text-only so it
can be pushed via the Muse GitHub connector snapshot route. `npm run icons`
(sharp, pinned) renders them from the root `icon.svg`; CI runs it — plus
`gradle wrapper` on Android — before the native builds. For a local native
build, run `npm run icons` first (and `gradle wrapper --gradle-version 9.8.2`
in `android/` if the wrapper jar is absent).

CI: `.github/workflows/build-mobile-android.yml` builds a debug APK +
unsigned release AAB; `build-mobile-ios.yml` does an unsigned iOS simulator
build check on macOS. Existing Windows installer workflow is unchanged.

## AdMob: test IDs now, real IDs before release

Currently Google's **official test IDs** everywhere, `isTesting: true`
(`src/admob.config.js`). To go live, Sunil creates an AdMob account + two
apps (Android/iOS) + one banner unit each, then replace:

1. `src/admob.config.js` — all four IDs, set `isTesting: false`
2. `android/app/src/main/AndroidManifest.xml` — `com.google.android.gms.ads.APPLICATION_ID`
3. `ios/App/App/Info.plist` — `GADApplicationIdentifier`

Then `npm run sync:web && npx cap sync`. Never click live ads on your own
devices (AdMob policy / invalid traffic); keep test IDs in debug builds.
Also complete AdMob app-ads.txt / store listing linking and UMP consent
configuration in the AdMob console.

Consent flow in `src/banner.js`: UMP consent info → consent form if
required → iOS ATT prompt only if not determined → initialise → banner.
No banner if `canRequestAds` is false.

## Store submission checklist (needs Sunil)

- [ ] Google Play Console developer account (one-time fee); Apple Developer
      Program (yearly fee)
- [ ] AdMob account + real app/banner IDs (above)
- [ ] Android release signing keystore (keep backed up; enrol in Play App
      Signing) and iOS distribution certificate/provisioning via Xcode
- [ ] Host `PRIVACY_POLICY_DRAFT.md` at a public URL, add contact email/date
- [ ] Play Data Safety + Apple privacy labels: declare AdMob data collection
      (device IDs, ad interactions, diagnostics); case/PHI data is
      on-device only and not collected by the developer
- [ ] Store listings: name "Actora JustifyIR", subtitle "IR pre-auth &
      appeal letters", screenshots, icon (`resources/icon-512.png` /
      `icon-1024.png`), medical-category declarations, target audience
      (healthcare professionals), content rating
- [ ] Test on a real Android + iPhone: letter generation, copy, print/PDF
      share sheet, banner clearance, offline use

## Known risks / notes

- **Print/PDF in WebView:** `window.print()` behaviour varies on mobile
  (Android WebView has no print dialog by default; iOS WKWebView may offer
  share/print). Verify on device; if poor, add a native share/PDF plugin
  (e.g. Capacitor Share + a PDF generator) as a follow-up. Copy-letter
  works regardless.
- **WebGPU AI assist:** unlikely to work in Android WebView / iOS WKWebView
  today; the app already degrades to manual/heuristic mode. Model downloads
  are large — consider hiding AI assist in the mobile shell later.
- **Ads vs privacy promise:** the banner SDK is the only added network
  component and never receives case data, but store privacy declarations
  must still disclose AdMob collection honestly (see draft policy).
- Guideline DB updates: edit root `index.html`/`guidelines-db.json` as
  today, then re-run `npm run sync:web && npx cap sync` and ship an update.
