// Copies the existing static Actora web app (repo root) into mobile/www,
// applying mobile-only tweaks. The root web app / GitHub Pages / desktop
// builds are never modified.
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const mobileDir = join(dirname(fileURLToPath(import.meta.url)), '..');
const rootDir = join(mobileDir, '..');
const www = join(mobileDir, 'www');

rmSync(www, { recursive: true, force: true });
mkdirSync(www, { recursive: true });

for (const f of ['guidelines-db.json', 'icon.svg', 'LICENSE']) {
  cpSync(join(rootDir, f), join(www, f));
}
cpSync(join(mobileDir, 'src', 'admob.config.js'), join(www, 'admob.config.js'));
cpSync(join(mobileDir, 'src', 'banner.js'), join(www, 'banner.js'));

let html = readFileSync(join(rootDir, 'index.html'), 'utf8');

// 1. Name/title for the store app.
html = html.replace(/<title>[^<]*<\/title>/, '<title>Actora JustifyIR — IR pre-auth & appeal letters</title>');
html = html.replace('Actora · India', 'Actora JustifyIR · India');

// 2. Safe-area viewport so content clears notches and the bottom banner.
html = html.replace(
  'content="width=device-width, initial-scale=1.0"',
  'content="width=device-width, initial-scale=1.0, viewport-fit=cover"'
);

// 3. No PWA service worker inside the native shell (assets are bundled;
//    a SW would fight Capacitor's local serving and cache stale letters code).
html = html.replace(/if\('serviceWorker' in navigator\)\{[\s\S]*?\n\}/, '/* service worker disabled in native shell */');

// 4. Mobile CSS: reserve banner space, lift sticky actions above the banner,
//    keep print/PDF output banner-free.
const mobileCss = `<style id="actora-mobile">
:root{--actora-banner-height:0px}
body.actora-banner-on{padding-bottom:calc(var(--actora-banner-height) + env(safe-area-inset-bottom))}
body.actora-banner-on .sticky-actions{bottom:calc(var(--actora-banner-height) + env(safe-area-inset-bottom) + 12px)}
@media print{body{padding-bottom:0 !important}.sticky-actions{bottom:12px}}
</style>`;
html = html.replace('</head>', `${mobileCss}\n</head>`);

// 5. Banner scripts (no-op outside the native shell).
html = html.replace('</body>', '<script src="admob.config.js"></script>\n<script src="banner.js"></script>\n</body>');

writeFileSync(join(www, 'index.html'), html);
console.log('www synced:', ['index.html', 'guidelines-db.json', 'icon.svg', 'admob.config.js', 'banner.js'].join(', '));
