// Flow görsellerini (Upscayl 4x) web boyutlarına çevirir → public/media
import sharp from 'sharp';
const up = (n) => `assets-src/up/${n}-4x.png`;
const out = 'public/media';
// Hero: masaüstü 2400 + 1600, mobil dikey kırpım (tır sağda → sağdan kırp)
await sharp(up('hero-b')).resize(2400).webp({ quality: 70, effort: 6 }).toFile(`${out}/hero-2400.webp`);
await sharp(up('hero-b')).resize(1600).webp({ quality: 72, effort: 6 }).toFile(`${out}/hero-1600.webp`);
{
  const m = await sharp(up('hero-b')).metadata(); // 6400x3600
  const w = Math.round(m.height * 0.82);
  await sharp(up('hero-b')).extract({ left: m.width - w - Math.round(m.width * 0.04), top: 0, width: w, height: m.height })
    .resize(900).webp({ quality: 70, effort: 6 }).toFile(`${out}/hero-mobile.webp`);
}
for (const n of ['yard', 'mountain', 'bridge', 'dock']) {
  await sharp(up(n)).resize(1600).webp({ quality: 74, effort: 6 }).toFile(`${out}/${n}-1600.webp`);
  await sharp(up(n)).resize(900).webp({ quality: 74, effort: 6 }).toFile(`${out}/${n}-900.webp`);
}
console.log('media ok');
