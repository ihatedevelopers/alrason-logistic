// Logo assets: run `node scripts/brand.mjs` after changing assets-src
import sharp from 'sharp';
const pub = 'public/img';
await sharp('assets-src/logo-sheet.jpg').extract({left:55,top:545,width:830,height:150}).webp({quality:88}).toFile(`${pub}/alrason-lockup.webp`);
await sharp('assets-src/logo-sheet.jpg').extract({left:55,top:545,width:830,height:150}).png().toFile(`${pub}/alrason-lockup.png`);
// square A-mark for favicons (padded on black)
const mark = await sharp('assets-src/logo-sheet.jpg').extract({left:55,top:770,width:275,height:175}).toBuffer();
const sq = sharp({create:{width:300,height:300,channels:3,background:'#000'}}).composite([{input:mark,left:12,top:62}]);
const sqBuf = await sq.png().toBuffer();
for (const s of [32,180,192,512]) await sharp(sqBuf).resize(s,s).png().toFile(`${pub}/icon-${s}.png`);
await sharp('assets-src/logo-main.jpg').resize(1200,800,{fit:'cover'}).webp({quality:85}).toFile(`${pub}/alrason-logo.webp`);
console.log('ok');
