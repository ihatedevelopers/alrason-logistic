// Dark-ink variant for white backgrounds: neutrals -> charcoal, reds kept.
import sharp from 'sharp';
for (const name of ['logo', 'lockup', 'mark']) {
  const src = `logo/alrason-${name}-transparent.png`;
  const {data, info} = await sharp(src).ensureAlpha().raw().toBuffer({resolveWithObject: true});
  for (let i = 0; i < data.length; i += 4) {
    const r = data[i], g = data[i+1], b = data[i+2];
    if (r - Math.max(g, b) > 45) { data[i] = 200; data[i+1] = 10; data[i+2] = 10; continue; }
    const l = (r + g + b) / 3;
    const v = Math.round(20 + (255 - l) * 0.45);
    data[i] = data[i+1] = data[i+2] = v;
  }
  await sharp(data, {raw: info}).png({compressionLevel: 9}).toFile(`logo/alrason-${name}-dark-ink.png`);
}
// web sizes
await sharp('logo/alrason-lockup-transparent.png').resize(720).webp({quality: 90, alphaQuality: 90}).toFile('public/img/alrason-lockup.webp');
await sharp('logo/alrason-lockup-transparent.png').resize(720).png({compressionLevel: 9}).toFile('public/img/alrason-lockup.png');
await sharp('logo/alrason-logo-transparent.png').resize(1200).webp({quality: 88, alphaQuality: 90}).toFile('public/img/alrason-logo.webp');
// favicons from upscaled A-mark on black square
const mark = await sharp('logo/alrason-mark-transparent.png').resize(440).toBuffer();
const mm = await sharp(mark).metadata();
const sq = await sharp({create: {width: 512, height: 512, channels: 4, background: '#000000ff'}})
  .composite([{input: mark, left: Math.round((512 - mm.width) / 2), top: Math.round((512 - mm.height) / 2)}]).png().toBuffer();
for (const s of [32, 180, 192, 512]) await sharp(sq).resize(s, s).png().toFile(`public/img/icon-${s}.png`);
await sharp(sq).resize(32, 32).png().toFile('public/favicon.png');
console.log('done');
