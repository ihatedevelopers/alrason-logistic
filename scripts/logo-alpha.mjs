// Black background -> true transparency (color-to-alpha / unmultiply black), then trim.
import sharp from 'sharp';
import fs from 'node:fs';
fs.mkdirSync('logo', {recursive: true});
const BLACK = 18; // background noise floor

async function toAlpha(input, region, out, {round=false}={}) {
  let img = sharp(input);
  if (region) img = img.extract(region);
  const {data, info} = await img.removeAlpha().raw().toBuffer({resolveWithObject: true});
  const {width: w, height: h} = info;
  const outBuf = Buffer.alloc(w * h * 4);
  for (let i = 0, j = 0; i < data.length; i += 3, j += 4) {
    let r = Math.max(0, data[i] - BLACK) * 255 / (255 - BLACK);
    let g = Math.max(0, data[i+1] - BLACK) * 255 / (255 - BLACK);
    let b = Math.max(0, data[i+2] - BLACK) * 255 / (255 - BLACK);
    let a = Math.max(r, g, b);
    if (round) { // round badge: keep its dark disc, cut white corners
      const p = j / 4, x = p % w, y = (p / w) | 0, cx = w / 2, cy = h / 2, rad = Math.min(w, h) / 2 - 2;
      const d = Math.hypot(x - cx, y - cy);
      outBuf[j] = data[i]; outBuf[j+1] = data[i+1]; outBuf[j+2] = data[i+2];
      outBuf[j+3] = d > rad ? 0 : d > rad - 2 ? Math.round(255 * (rad - d) / 2) : 255;
      continue;
    }
    if (a < 6) { a = 0; }
    const k = a ? 255 / a : 0;
    outBuf[j] = Math.min(255, Math.round(r * k));
    outBuf[j+1] = Math.min(255, Math.round(g * k));
    outBuf[j+2] = Math.min(255, Math.round(b * k));
    outBuf[j+3] = Math.round(a);
  }
  await sharp(outBuf, {raw: {width: w, height: h, channels: 4}})
    .trim({threshold: 1}).png({compressionLevel: 9}).toFile(out);
  const m = await sharp(out).metadata();
  console.log(out, m.width + 'x' + m.height);
}

const S = 4;
const R = (l, t, w, h) => ({left: l * S, top: t * S, width: w * S, height: h * S});
await toAlpha('assets-src/up/logo-main-4x.png', R(60, 110, 1420, 710), 'logo/alrason-logo-transparent.png');
await toAlpha('assets-src/up/logo-sheet-4x.png', R(55, 545, 830, 150), 'logo/alrason-lockup-transparent.png');
await toAlpha('assets-src/up/logo-sheet-4x.png', R(55, 770, 275, 175), 'logo/alrason-mark-transparent.png');
await toAlpha('assets-src/up/logo-sheet-4x.png', R(1320, 790, 170, 140), 'logo/alrason-globe-transparent.png');
await toAlpha('assets-src/up/logo-round-4x.png', null, 'logo/alrason-round.png', {round: true});
// also black-background full logo for social profiles
await sharp('assets-src/up/logo-main-4x.png').png({compressionLevel: 9}).toFile('logo/alrason-logo-black-bg.png');
