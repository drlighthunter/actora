import fs from 'fs';
import path from 'path';

const root = path.resolve(process.cwd(), '..');
const www = path.resolve(process.cwd(), 'www');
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

// Make sure service worker registration works from / in capacitor context; keep as-is.
// Ensure index.html has viewport/meta already (it does).
console.log('sync complete');
