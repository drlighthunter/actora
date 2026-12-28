// Actora JustifyIR mobile shell: single subtle anchored banner at the bottom.
// Runs only inside the native Capacitor shell; a no-op in a plain browser.
// Privacy: this script never reads form/case data and sends nothing itself.
// The AdMob SDK is the only network component added by the mobile shell.
(function () {
  var cap = window.Capacitor;
  if (!cap || !cap.isNativePlatform || !cap.isNativePlatform()) return;
  var platform = cap.getPlatform(); // 'android' | 'ios'
  var cfg = window.ACTORA_ADMOB || {};
  var adId = platform === 'ios' ? cfg.iosBannerUnitId : cfg.androidBannerUnitId;
  if (!adId) return;

  function setBannerSpace(px) {
    document.documentElement.style.setProperty('--actora-banner-height', px + 'px');
    document.body.classList.toggle('actora-banner-on', px > 0);
  }

  async function start() {
    var AdMob = cap.Plugins && cap.Plugins.AdMob;
    if (!AdMob) return;
    try {
      // Consent first (UMP). If consent is required and unavailable/denied,
      // canRequestAds is false and we simply show no banner.
      var consent = null;
      try { consent = await AdMob.requestConsentInfo(); } catch (e) { /* continue */ }
      if (consent && consent.isConsentFormAvailable && consent.status === 'REQUIRED') {
        try { consent = await AdMob.showConsentForm(); } catch (e) { /* continue */ }
      }
      if (consent && consent.canRequestAds === false) return;

      // iOS App Tracking Transparency: ask once, only if not yet determined.
      if (platform === 'ios') {
        try {
          var t = await AdMob.trackingAuthorizationStatus();
          if (t && t.status === 'notDetermined') await AdMob.requestTrackingAuthorization();
        } catch (e) { /* non-personalised ads still work */ }
      }

      await AdMob.initialize({ initializeForTesting: !!cfg.isTesting });

      if (AdMob.addListener) {
        AdMob.addListener('bannerAdSizeChanged', function (size) {
          if (size && size.height) setBannerSpace(size.height);
        });
        AdMob.addListener('bannerAdFailedToLoad', function () { setBannerSpace(0); });
      }

      await AdMob.showBanner({
        adId: adId,
        adSize: 'ADAPTIVE_BANNER',
        position: 'BOTTOM_CENTER',
        margin: 0,
        isTesting: !!cfg.isTesting
      });
      // Reserve space immediately so content/sticky actions are never covered;
      // refined by bannerAdSizeChanged when the real height arrives.
      setBannerSpace(60);
    } catch (e) {
      setBannerSpace(0); // Ads must never break the letter workflow.
    }
  }

  // Hide the reserved space while printing/exporting so PDFs stay clean.
  window.addEventListener('beforeprint', function () { setBannerSpace(0); });
  window.addEventListener('afterprint', function () { setBannerSpace(60); });

  if (document.readyState === 'complete') start();
  else window.addEventListener('load', function () { setTimeout(start, 400); });
})();
