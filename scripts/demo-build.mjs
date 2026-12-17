// GitHub Pages demo derlemesi: DEMO=1 astro build, sonra kök yolları (/media, /img, /en/...) alt klasöre çevirir,
// noindex ekler, robots.txt'yi kapatır. Çıktı: dist/
import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
const BASE = '/alrason-logistic';
execSync('npx astro build', { stdio: 'inherit', env: { ...process.env, DEMO: '1' } });
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
const fix = (s) =>
  s
    // attribute değerleri: "/x" → "/alrason-logistic/x" (// ve zaten base olanlar hariç)
    .replace(/((?:src|href|poster|data-src|data-webm|content|action)=")\/(?!\/|alrason-logistic)/g, `$1${BASE}/`)
    // srcset içindeki her aday
    .replace(/(srcset=")([^"]+)"/g, (_, a, v) => a + v.replace(/(^|,\s*)\/(?!\/|alrason-logistic)/g, `$1${BASE}/`) + '"');
for (const f of walk('dist')) {
  if (f.endsWith('.html')) {
    let s = fs.readFileSync(f, 'utf8');
    s = fix(s).replace('<meta name="robots" content="index, follow, max-image-preview:large">', '<meta name="robots" content="noindex, nofollow">');
    fs.writeFileSync(f, s);
  }
  if (f.endsWith('site.webmanifest')) fs.writeFileSync(f, fs.readFileSync(f, 'utf8').replaceAll('"/img/', `"${BASE}/img/`).replace('"start_url": "/"', `"start_url": "${BASE}/"`));
}
fs.writeFileSync('dist/robots.txt', 'User-agent: *\nDisallow: /\n');
fs.writeFileSync('dist/.nojekyll', '');
console.log('demo build ok');
