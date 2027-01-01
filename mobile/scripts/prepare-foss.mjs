import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const mobileDir = path.resolve(__dirname, '..');

// 1) Remove AdMob from capacitor.config.json
const capPath = path.join(mobileDir, 'capacitor.config.json');
const cap = JSON.parse(fs.readFileSync(capPath, 'utf8'));
if (cap.plugins && cap.plugins.AdMob) {
  delete cap.plugins.AdMob;
  if (Object.keys(cap.plugins).length === 0) delete cap.plugins;
  fs.writeFileSync(capPath, JSON.stringify(cap, null, 2) + '\n');
  console.log('removed AdMob from capacitor.config.json');
} else {
  console.log('no AdMob plugin in capacitor.config.json');
}

// 2) Remove AdMob APPLICATION_ID meta-data from AndroidManifest.xml
const manifestPath = path.join(mobileDir, 'android/app/src/main/AndroidManifest.xml');
if (fs.existsSync(manifestPath)) {
  let m = fs.readFileSync(manifestPath, 'utf8');
  const before = m;
  m = m.replace(/\s*<!-- AdMob App ID.*?-->\s*<meta-data\s+android:name="com\.google\.android\.gms\.ads\.APPLICATION_ID"\s+android:value="[^"]*"\s*\/>\s*/s, '\n\n');
  if (m === before) {
    // try without comment
    m = m.replace(/\s*<meta-data\s+android:name="com\.google\.android\.gms\.ads\.APPLICATION_ID"\s+android:value="[^"]*"\s*\/>\s*/s, '\n');
  }
  if (m !== before) {
    fs.writeFileSync(manifestPath, m);
    console.log('removed AdMob APPLICATION_ID from AndroidManifest.xml');
  } else {
    console.log('no AdMob APPLICATION_ID meta-data found in AndroidManifest.xml');
  }
}

// 3) Remove GADApplicationIdentifier from iOS Info.plist
const plistPath = path.join(mobileDir, 'ios/App/App/Info.plist');
if (fs.existsSync(plistPath)) {
  let p = fs.readFileSync(plistPath, 'utf8');
  const before = p;
  p = p.replace(/\s*<key>GADApplicationIdentifier<\/key>\s*<string>[^<]*<\/string>/s, '');
  if (p !== before) {
    fs.writeFileSync(plistPath, p);
    console.log('removed GADApplicationIdentifier from iOS Info.plist');
  } else {
    console.log('no GADApplicationIdentifier found in Info.plist');
  }
}

// 4) Remove @capacitor-community/admob from package.json dependencies
const pkgPath = path.join(mobileDir, 'package.json');
const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));
if (pkg.dependencies && pkg.dependencies['@capacitor-community/admob']) {
  delete pkg.dependencies['@capacitor-community/admob'];
  fs.writeFileSync(pkgPath, JSON.stringify(pkg, null, 2) + '\n');
  console.log('removed @capacitor-community/admob from package.json');
} else {
  console.log('no @capacitor-community/admob in package.json');
}

console.log('FOSS prep complete. Next: npm install (or npm uninstall) and npx cap sync.');
