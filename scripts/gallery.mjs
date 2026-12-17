// Hizmet galerileri: 4:3, 3 boyut (800/1200/1800), yüksek kalite webp → public/media/g-*.webp
import sharp from 'sharp';
const src = {
  coast: 'assets-src/flow/svc/svc-coast.jpeg', istanbul: 'assets-src/flow/svc/svc-istanbul.jpeg',
  alps: 'assets-src/flow/svc/svc-alps.jpeg', border: 'assets-src/flow/svc/svc-border.jpeg', port: 'assets-src/flow/svc/svc-port.jpeg',
  mountain: 'assets-src/up/mountain-4x.png', bridge: 'assets-src/up/bridge-4x.png', dock: 'assets-src/up/dock-4x.png',
  drone: 'assets-src/up/cine-2-4x.png', aerial: 'assets-src/up/cine-3-4x.png', doors: 'assets-src/up/cine-4-4x.png',
};
// 16:9 kaynaklar 4:3'e kırpılırken odak (0..1, soldan)
const focus = { mountain: 0.55, bridge: 0.35, dock: 0.6, drone: 0.7, aerial: 0.45, doors: 0.6 };
for (const [n, f] of Object.entries(src)) {
  const img = sharp(f); const m = await img.metadata();
  let pipe = sharp(f);
  const want = m.height * 4 / 3;
  if (m.width > want + 2) {
    const fx = focus[n] ?? 0.5;
    const left = Math.max(0, Math.min(m.width - want, Math.round(m.width * fx - want / 2)));
    pipe = pipe.extract({ left, top: 0, width: Math.round(want), height: m.height });
  }
  const buf = await pipe.toBuffer();
  for (const w of [800, 1200, 1800]) {
    await sharp(buf).resize(w, Math.round(w * 3 / 4), { fit: 'cover' }).sharpen({ sigma: 0.6 })
      .webp({ quality: w === 1800 ? 72 : 76, effort: 6 }).toFile(`public/media/g-${n}-${w}.webp`);
  }
}
console.log('gallery ok');
