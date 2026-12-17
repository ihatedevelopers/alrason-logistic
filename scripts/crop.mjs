import sharp from 'sharp';
const out = process.argv[2] || 'tmp';
await sharp('assets-src/logo-sheet.jpg').extract({left:55,top:545,width:830,height:150}).toFile(`${out}/lockup.png`);
await sharp('assets-src/logo-sheet.jpg').extract({left:55,top:770,width:275,height:175}).toFile(`${out}/amark.png`);
await sharp('assets-src/logo-main.jpg').extract({left:290,top:120,width:1060,height:470}).toFile(`${out}/emblem.png`);
