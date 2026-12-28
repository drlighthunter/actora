// Regenerate every PNG icon/splash from the text source ../icon.svg.
// PNGs are gitignored (not committed) so the branch stays text-only and can be
// pushed via the Muse GitHub connector snapshot route; CI runs this before
// the native builds. Run locally with: npm run icons
import { mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const mobile = join(dirname(fileURLToPath(import.meta.url)), '..');
const svg = join(mobile, '..', 'icon.svg');
const BG = { r: 11, g: 18, b: 32, alpha: 1 }; // #0b1220, icon background

const icons = []; // [relative path, size]
for (const [density, size] of [['mdpi', 48], ['hdpi', 72], ['xhdpi', 96], ['xxhdpi', 144], ['xxxhdpi', 192]]) {
  for (const name of ['ic_launcher.png', 'ic_launcher_foreground.png', 'ic_launcher_round.png']) {
    icons.push([`android/app/src/main/res/mipmap-${density}/${name}`, size]);
  }
}
icons.push(['ios/App/App/Assets.xcassets/AppIcon.appiconset/AppIcon-512@2x.png', 1024]);
icons.push(['resources/icon-512.png', 512], ['resources/icon-1024.png', 1024]);

const splashes = []; // [relative path, width, height]
for (const [density, w, h] of [
  ['mdpi', 480, 320], ['hdpi', 800, 480], ['xhdpi', 1280, 720],
  ['xxhdpi', 1600, 960], ['xxxhdpi', 1920, 1280],
]) {
  splashes.push([`android/app/src/main/res/drawable-land-${density}/splash.png`, w, h]);
  splashes.push([`android/app/src/main/res/drawable-port-${density}/splash.png`, h, w]);
}
splashes.push(['android/app/src/main/res/drawable/splash.png', 480, 320]);
for (const name of ['splash-2732x2732.png', 'splash-2732x2732-1.png', 'splash-2732x2732-2.png']) {
  splashes.push([`ios/App/App/Assets.xcassets/Splash.imageset/${name}`, 2732, 2732]);
}

async function write(rel, pipeline) {
  const out = join(mobile, rel);
  mkdirSync(dirname(out), { recursive: true });
  await pipeline.png().toFile(out);
  console.log('generated', rel);
}

for (const [rel, size] of icons) {
  await write(rel, sharp(svg, { density: 384 }).resize(size, size));
}
for (const [rel, w, h] of splashes) {
  const iconSize = Math.round(Math.min(w, h) * 0.35);
  const icon = await sharp(svg, { density: 384 }).resize(iconSize, iconSize).png().toBuffer();
  await write(rel, sharp({ create: { width: w, height: h, channels: 4, background: BG } })
    .composite([{ input: icon, gravity: 'centre' }]));
}
console.log(`Done: ${icons.length} icons, ${splashes.length} splashes.`);
