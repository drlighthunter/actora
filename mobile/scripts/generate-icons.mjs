import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

const root = path.resolve(process.cwd(), '..');
const svgPath = path.join(root, 'icon.svg');
const resDir = path.resolve(process.cwd(), 'resources');
fs.mkdirSync(resDir, { recursive: true });

const svg = fs.readFileSync(svgPath);

async function png(bufOrSvg, size, outPath, bg={r:11,g:18,b:32,alpha:1}) {
  await sharp(bufOrSvg).resize(size, size, { fit: 'contain', background: bg }).png().toFile(outPath);
  console.log('generated', path.relative(process.cwd(), outPath));
}

async function makeSplashPng(width, height, outPath) {
  const iconSize = Math.round(Math.min(width, height) * 0.35);
  const icon = await sharp(svg).resize(iconSize, iconSize, { fit: 'contain', background: {r:11,g:18,b:32,alpha:1} }).png().toBuffer();
  await sharp({ create: { width, height, channels: 4, background: {r:11,g:18,b:32,alpha:1} } })
    .composite([{ input: icon, gravity: 'center' }]).png().toFile(outPath);
  console.log('generated', path.relative(process.cwd(), outPath));
}

const baseIcons = [
  ['icon-1024.png', 1024],
  ['icon-512.png', 512],
  ['icon-192.png', 192],
  ['icon.png', 1024],
];
for (const [name, size] of baseIcons) await png(svg, size, path.join(resDir, name));

await makeSplashPng(2732, 2732, path.join(resDir, 'splash.png'));
await makeSplashPng(2732, 2732, path.join(resDir, 'splash-dark.png'));

// copy for web/www
fs.mkdirSync(path.join(process.cwd(), 'www'), { recursive: true });
fs.copyFileSync(path.join(resDir, 'icon-192.png'), path.join(process.cwd(), 'www', 'icon-192.png'));
fs.copyFileSync(path.join(resDir, 'icon-512.png'), path.join(process.cwd(), 'www', 'icon-512.png'));

// Android icons
const androidRes = path.join(process.cwd(), 'android', 'app', 'src', 'main', 'res');
const androidSizes = { mdpi:48, hdpi:72, xhdpi:96, xxhdpi:144, xxxhdpi:192 };
if (fs.existsSync(androidRes)) {
  for (const [density, size] of Object.entries(androidSizes)) {
    const dir = path.join(androidRes, `mipmap-${density}`);
    fs.mkdirSync(dir, { recursive: true });
    await png(svg, size, path.join(dir, 'ic_launcher.png'));
    await png(svg, size, path.join(dir, 'ic_launcher_round.png'));
    await png(svg, size, path.join(dir, 'ic_launcher_foreground.png'));
  }
  // splashes
  const splashSizes = {
    'drawable-port-mdpi': [320,480], 'drawable-port-hdpi':[480,800], 'drawable-port-xhdpi':[720,1280], 'drawable-port-xxhdpi':[960,1600], 'drawable-port-xxxhdpi':[1280,1920],
    'drawable-land-mdpi': [480,320], 'drawable-land-hdpi':[800,480], 'drawable-land-xhdpi':[1280,720], 'drawable-land-xxhdpi':[1600,960], 'drawable-land-xxxhdpi':[1920,1280],
    'drawable': [480,800]
  };
  for (const [dirName, [w,h]] of Object.entries(splashSizes)) {
    const dir = path.join(androidRes, dirName);
    fs.mkdirSync(dir, { recursive: true });
    await makeSplashPng(w, h, path.join(dir, 'splash.png'));
  }
}

// iOS icons
const iosIconDir = path.join(process.cwd(), 'ios', 'App', 'App', 'Assets.xcassets', 'AppIcon.appiconset');
if (fs.existsSync(iosIconDir)) {
  await png(svg, 1024, path.join(iosIconDir, 'AppIcon-512@2x.png'));
}
const iosSplashDir = path.join(process.cwd(), 'ios', 'App', 'App', 'Assets.xcassets', 'Splash.imageset');
if (fs.existsSync(iosSplashDir)) {
  for (const name of ['splash-2732x2732.png','splash-2732x2732-1.png','splash-2732x2732-2.png']) {
    await makeSplashPng(2732,2732, path.join(iosSplashDir, name));
  }
}

console.log('icons done');
