// Hizmet kartı videoları: 4:3, 960x720, içinde geçişli ve dikişsiz döngü.
// Kullanım: node scripts/svc-video.mjs   (assets-src/video/*.mp4 → public/media/svc-XX.mp4 + poster .webp)
import { execFileSync } from 'node:child_process';
const V = 'assets-src/video/';
const W = 960, H = 720, X = 0.7; // geçiş süresi
// [dosya, başlangıç sn, süre sn, yatay odak 0..1 (16:9 → 4:3 kırpımı)]
const services = {
  '01': [['nv-coast.mp4', 0.6, 3.6, 0.5], ['cv-mountain.mp4', 0.6, 3.6, 0.55], ['nv-istanbul.mp4', 0.8, 3.6, 0.5], ['clip-mountain.mp4', 1.0, 3.6, 0.55]],
  '02': [['nv-alps.mp4', 0.6, 3.6, 0.5], ['cv-aerial.mp4', 1.0, 3.4, 0.45], ['nv-border.mp4', 0.8, 3.6, 0.5], ['clip-bridge.mp4', 1.0, 3.6, 0.4]],
  '03': [['nv-port.mp4', 0.6, 3.8, 0.5], ['clip-dock.mp4', 1.0, 3.6, 0.6], ['cv-dock.mp4', 2.0, 3.8, 0.62]],
};
const only = process.argv[2];

for (const [code, shots] of Object.entries(services)) {
  if (only && only !== code) continue;
  // dikişsiz döngü: ilk çekim X sn ileriden başlar, sonda aynı çekimin ilk X sn'si eklenir
  const segs = [[shots[0][0], shots[0][1] + X, shots[0][2] - X, shots[0][3]], ...shots.slice(1), [shots[0][0], shots[0][1], X, shots[0][3]]];
  const args = ['-y', '-v', 'error'];
  for (const [f, ss, d] of segs) args.push('-ss', String(ss), '-t', String(d + 0.1), '-i', V + f);
  const parts = [];
  for (let i = 0; i < segs.length; i++) {
    const [, , d, fx] = segs[i];
    // önce 720 yüksekliğe ölçekle, sonra odak noktasına göre 960 genişlikte kırp
    parts.push(`[${i}:v]scale=-2:${H}:flags=lanczos,crop=${W}:${H}:'max(0,min(iw-${W},iw*${fx}-${W / 2}))':0,setsar=1,fps=24,trim=duration=${d},setpts=PTS-STARTPTS,eq=contrast=1.06:saturation=1.06,format=yuv420p[s${i}]`);
  }
  let prev = 's0', t = segs[0][2];
  const fx = ['fade', 'fadeblack', 'smoothleft', 'fade', 'fade'];
  for (let i = 1; i < segs.length; i++) {
    const out = i === segs.length - 1 ? 'v' : `x${i}`;
    // son geçiş her zaman düz 'fade': döngü başına birebir bağlansın
    const tr = i === segs.length - 1 ? 'fade' : fx[(i - 1) % fx.length];
    parts.push(`[${prev}][s${i}]xfade=transition=${tr}:duration=${X}:offset=${(t - X).toFixed(3)}[${out}]`);
    t = t - X + segs[i][2];
    prev = out;
  }
  args.push('-filter_complex', parts.join(';'), '-map', '[v]', '-an',
    '-c:v', 'libx264', '-preset', 'slow', '-crf', '29', '-profile:v', 'high', '-pix_fmt', 'yuv420p', '-movflags', '+faststart',
    `public/media/svc-${code}.mp4`);
  execFileSync('ffmpeg', args, { stdio: 'inherit' });
  execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', `public/media/svc-${code}.mp4`, '-frames:v', '1', '-c:v', 'libwebp', '-quality', '78', `public/media/svc-${code}.webp`], { stdio: 'inherit' });
  console.log(code, 'ok ≈', t.toFixed(1), 's');
}
