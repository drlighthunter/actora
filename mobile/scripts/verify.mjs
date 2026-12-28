// Lightweight checks on the synced www bundle (no native SDK needed).
import { existsSync, readFileSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const www = join(dirname(fileURLToPath(import.meta.url)), '..', 'www');
let fail = 0;
const check = (name, ok) => { console.log((ok ? 'PASS' : 'FAIL') + ' ' + name); if (!ok) fail++; };

for (const f of ['index.html', 'guidelines-db.json', 'icon.svg', 'admob.config.js', 'banner.js']) {
  check(`www/${f} exists`, existsSync(join(www, f)) && statSync(join(www, f)).size > 0);
}
const html = readFileSync(join(www, 'index.html'), 'utf8');
check('title is Actora JustifyIR', html.includes('<title>Actora JustifyIR'));
check('banner scripts injected', html.includes('admob.config.js') && html.includes('banner.js'));
check('banner space CSS injected', html.includes('--actora-banner-height'));
check('service worker disabled in shell', !html.includes("serviceWorker.register"));
const db = JSON.parse(readFileSync(join(www, 'guidelines-db.json'), 'utf8'));
const count = db.count ?? (db.procedures ? db.procedures.length : 0);
check(`guideline DB parses (${count} procedures)`, count >= 40);
const banner = readFileSync(join(www, 'banner.js'), 'utf8');
check('banner only (no interstitial/rewarded)', !/interstitial|rewarded|appOpen/i.test(banner.replace(/no interstitial[^\n]*/i, '')));
process.exit(fail ? 1 : 0);
