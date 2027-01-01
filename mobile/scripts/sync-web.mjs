import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const mobileDir = path.resolve(__dirname, '..');
const root = path.resolve(mobileDir, '..');
const www = path.resolve(mobileDir, 'www');
fs.mkdirSync(www, { recursive: true });

const files = [
  'index.html',
  'guidelines-db.json',
  'sw.js',
  'manifest.webmanifest',
  'icon.svg',
  'README.md',
  'LICENSE'
];

for (const f of files) {
  const src = path.join(root, f);
  const dst = path.join(www, f);
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, dst);
    console.log('copied', f);
  } else {
    console.warn('missing', f);
  }
}

fs.copyFileSync(path.join(root, 'index.html'), path.join(www, 'app.html'));
console.log('copied index.html -> app.html (wrapped app)');

// Mobile wrapper: loads bundled Actora app + small bottom banner slot.
// On Android (Capacitor + AdMob plugin), shows a real AdMob banner using the configured ad unit.
// On web/FOSS without plugin, falls back to a non-tracking support banner.
const wrapper = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
  <title>Actora JustifyIR</title>
  <meta name="theme-color" content="#0b1220">
  <style>
    html,body{margin:0;padding:0;height:100%;background:#0b1220;color:#e8eefc;font-family:system-ui,-apple-system,Segoe UI,Roboto,Arial,sans-serif}
    #app-frame{position:fixed;top:0;left:0;right:0;bottom:56px;border:0;width:100%;height:calc(100% - 56px);background:#0b1220}
    #ad-banner{position:fixed;left:0;right:0;bottom:0;min-height:56px;height:calc(56px + env(safe-area-inset-bottom));display:flex;align-items:center;justify-content:center;background:#0f1830;border-top:1px solid #22314f;color:#9fb2cc;font-size:12px;z-index:9999;padding:6px 10px calc(6px + env(safe-area-inset-bottom));box-sizing:border-box}
    #ad-banner .inner{max-width:100%;text-align:center;line-height:1.35}
    #ad-label{font-size:10px;border:1px solid #35507f;border-radius:4px;padding:1px 5px;color:#bcd0f5;margin-right:6px;vertical-align:middle}
    #ad-banner a{color:#8ecbff;text-decoration:none}
    #ad-banner button{margin-left:8px;background:transparent;border:1px solid #35507f;color:#bcd0f5;border-radius:6px;padding:3px 8px;font-size:11px;cursor:pointer}
  </style>
</head>
<body>
  <iframe id="app-frame" src="./app.html" title="Actora" loading="eager"></iframe>
  <div id="ad-banner" role="note" aria-label="Support banner">
    <div class="inner">
      <span id="ad-label">AD / SUPPORT</span>
      <span id="ad-text">Actora is free for IRs. <a href="https://github.com/sponsors/drlighthunter" target="_blank" rel="noopener noreferrer">Sponsor</a> or share it with a colleague.</span>
      <button id="ad-hide" type="button" aria-label="Hide banner">Hide</button>
    </div>
  </div>
  <script>
    (function(){
      var key='actora_banner_hidden_until';
      var hideUntil=+localStorage.getItem(key)||0;
      var banner=document.getElementById('ad-banner');
      var frame=document.getElementById('app-frame');
      function show(){ banner.style.display='flex'; frame.style.bottom='56px'; frame.style.height='calc(100% - 56px)'; }
      function hide(){ banner.style.display='none'; frame.style.bottom='0'; frame.style.height='100%'; }
      if(Date.now()<hideUntil){ hide(); } else { show(); }
      document.getElementById('ad-hide').addEventListener('click', function(){
        localStorage.setItem(key, String(Date.now()+7*24*60*60*1000)); // hide for 7 days
        hide();
        try {
          var AdMob = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.AdMob;
          if (AdMob && AdMob.hideBanner) AdMob.hideBanner();
        } catch(e) {}
      });

      async function initAdMob(){
        try {
          var cap = window.Capacitor;
          var AdMob = cap && cap.Plugins && cap.Plugins.AdMob;
          if (!AdMob || !cap.isNativePlatform || !cap.isNativePlatform()) return; // web/foss fallback banner stays
          await AdMob.initialize({ requestTrackingAuthorization: false, initializeForTesting: false });
          // Small bottom banner (non-intrusive). Use platform-specific AdMob banner unit IDs.
          var platform = (cap.getPlatform && cap.getPlatform()) || 'android';
          var adIds = {
            android: 'ca-app-pub-2194842602094934/6211839377',
            ios: 'ca-app-pub-2194842602094934/5839238625'
          };
          var adId = adIds[platform] || adIds.android;
          if (!adId || adId.indexOf('XXXX') !== -1) {
            console.log('No AdMob banner unit ID configured for platform:', platform);
            return; // keep support banner fallback visible
          }
          await AdMob.showBanner({
            adId: adId,
            adSize: 'BANNER',
            position: 'BOTTOM_CENTER',
            margin: 0,
            isTesting: false
          });
          // Native banner overlays the bottom slot; keep iframe spacing so UI not covered.
          show();
          var inner = banner.querySelector('.inner');
          if (inner) inner.style.visibility = 'hidden';
        } catch (e) {
          // Keep support banner visible as fallback.
          console.log('AdMob init failed, using support banner fallback', e);
        }
      }
      document.addEventListener('DOMContentLoaded', initAdMob);
    })();
  </script>
</body>
</html>`;
fs.writeFileSync(path.join(www, 'index.html'), wrapper);
console.log('wrote mobile wrapper index.html with AdMob/support banner slot');
console.log('sync complete');
