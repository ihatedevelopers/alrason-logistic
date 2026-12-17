// 1200x630 paylaşım görseli: siyah zemin + kırmızı ışık + logo
import sharp from 'sharp';
const logo = await sharp('logo/alrason-logo-transparent.png').resize({ width: 900 }).toBuffer();
const m = await sharp(logo).metadata();
const glow = Buffer.from(`<svg width="1200" height="630"><defs><radialGradient id="g" cx="50%" cy="58%" r="60%"><stop offset="0" stop-color="#830000" stop-opacity=".75"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient></defs><rect width="1200" height="630" fill="#000"/><rect width="1200" height="630" fill="url(#g)"/><rect x="0" y="618" width="1200" height="12" fill="#bc0202"/></svg>`);
await sharp(glow).composite([{ input: logo, left: Math.round((1200 - m.width) / 2), top: Math.round((630 - m.height) / 2) - 6 }])
  .jpeg({ quality: 86, mozjpeg: true }).toFile('public/img/og.jpg');
console.log('og ok');
