import fs from 'fs';
import path from 'path';
const www = path.resolve(process.cwd(), 'www');
const required = ['index.html','guidelines-db.json','manifest.webmanifest','sw.js','icon.svg'];
let ok = true;
for (const f of required) {
  const p = path.join(www, f);
  if (!fs.existsSync(p)) { console.error('MISSING', f); ok = false; }
  else { console.log('OK', f, fs.statSync(p).size); }
}
if (!ok) process.exit(1);
console.log('verify passed');
