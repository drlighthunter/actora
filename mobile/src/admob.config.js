// Actora JustifyIR — AdMob configuration. ONE small bottom banner only.
// No interstitial, rewarded, app-open or pop-up ads anywhere in this app.
//
// These are Google's OFFICIAL TEST IDs. Replace ALL FOUR values with Sunil's
// real AdMob IDs before a store release, and set isTesting:false:
//   1. androidAppId / iosAppId below (also mirrored in
//      android/app/src/main/AndroidManifest.xml  -> com.google.android.gms.ads.APPLICATION_ID
//      ios/App/App/Info.plist                    -> GADApplicationIdentifier)
//   2. androidBannerUnitId / iosBannerUnitId below
// Never click live ads on your own device; keep test IDs in debug builds.
window.ACTORA_ADMOB = {
  isTesting: true,
  androidAppId: 'ca-app-pub-3940256099942544~3347511713', // Google test app ID
  iosAppId: 'ca-app-pub-3940256099942544~1458002511',     // Google test app ID
  androidBannerUnitId: 'ca-app-pub-3940256099942544/6300978111', // Google test banner
  iosBannerUnitId: 'ca-app-pub-3940256099942544/2934735716'      // Google test banner
};
