// Logolu kapanış kartları (gerçek logo, yapay zekâ çizimi değil)
import sharp from 'sharp';
const W = 1920, H = 1080;
const glow = (cx, cy) => Buffer.from(`<svg width="${W}" height="${H}"><defs><radialGradient id="g" cx="${cx}" cy="${cy}" r="55%"><stop offset="0" stop-color="#a00000" stop-opacity=".55"/><stop offset=".5" stop-color="#3a0000" stop-opacity=".35"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient></defs><rect width="100%" height="100%" fill="#000"/><rect width="100%" height="100%" fill="url(#g)"/></svg>`);
const text = (lines) => Buffer.from(`<svg width="${W}" height="${H}">${lines.map(l => `<text x="${l.x}" y="${l.y}" fill="${l.c}" font-family="Segoe UI, Arial" font-weight="${l.w}" font-size="${l.s}" letter-spacing="${l.ls}" text-anchor="middle">${l.t}</text>`).join('')}</svg>`);

// Film kapanışı: ortada logo + slogan + site
{
  const logo = await sharp('logo/alrason-logo-transparent.png').resize({ width: 940 }).toBuffer();
  const m = await sharp(logo).metadata();
  await sharp(glow('50%', '45%')).composite([
    { input: logo, left: Math.round((W - m.width) / 2), top: 175 },
    { input: text([
      { x: 960, y: 790, c: '#ececef', w: 600, s: 40, ls: 10, t: 'TÜRKİYE  ⇄  AVRUPA' },
      { x: 960, y: 850, c: '#ff2a2a', w: 700, s: 30, ls: 4, t: 'alrasonlogistic.com' },
    ]) },
  ]).png().toFile('assets-src/video/endcard-film.png');
}
// Hero kapanışı: logo sağ yarıda (sol taraf başlığa ait), yazısız
{
  const logo = await sharp('logo/alrason-logo-transparent.png').resize({ width: 820 }).toBuffer();
  const m = await sharp(logo).metadata();
  await sharp(glow('70%', '45%')).composite([
    { input: logo, left: Math.round(W * 0.7 - m.width / 2), top: Math.round(H * 0.44 - m.height / 2) },
  ]).png().toFile('assets-src/video/endcard-hero.png');
}
console.log('endcards ok');
