// Tanıtım filmi montajı (ffmpeg). Kullanım: node scripts/film.mjs film|hero
import { execFileSync } from 'node:child_process';
const mode = process.argv[2] || 'film';
const film = mode === 'film';
const [W, H] = film ? [1920, 1080] : [1280, 720];
const V = 'assets-src/video/';
// [dosya, başlangıç(s), süre(s), hız (1=normal, >1 yavaş)]
const shots = [
  ['cv-wheel.mp4', 0.8, 3.0, 1.25],
  ['cv-low.mp4', 0.6, 3.2, 1],
  ['cv-mountain.mp4', 0.5, 4.0, 1],
  ['cv-aerial.mp4', 1.0, 3.4, 1],
  ['cv-cab.mp4', 2.0, 3.4, 1],
  ['cv-dock.mp4', 2.0, 3.8, 1],
];
const END = film ? 4.6 : 4.0;
const X = 0.55; // geçiş süresi
const args = ['-y', '-v', 'error'];
for (const [f, ss, d, sp] of shots) args.push('-ss', String(ss), '-t', String(d / sp + 0.1), '-i', V + f);
args.push('-loop', '1', '-t', String(END), '-i', V + (film ? 'endcard-film.png' : 'endcard-hero.png'));

const grade = `scale=${W}:${H}:flags=lanczos,setsar=1,fps=24,eq=contrast=1.07:saturation=1.08:gamma=0.97,unsharp=5:5:0.45`;
const parts = shots.map(([, , d, sp], i) => `[${i}:v]setpts=${sp}*PTS,trim=duration=${d},${grade},format=yuv420p[s${i}]`);
const n = shots.length;
parts.push(`[${n}:v]scale=${W}:${H},setsar=1,fps=24,zoompan=z='1.0+0.0009*on':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=${W}x${H}:fps=24,trim=duration=${END},fade=t=in:st=0:d=0.8,fade=t=out:st=${END - 0.7}:d=0.7,format=yuv420p[s${n}]`);
// xfade zinciri
let prev = 's0', t = shots[0][2];
const trans = ['fadeblack', 'smoothleft', 'fade', 'fadeblack', 'fade', 'fadeblack'];
for (let i = 1; i <= n; i++) {
  const off = (t - X).toFixed(3);
  const out = i === n ? 'cut' : `x${i}`;
  parts.push(`[${prev}][s${i}]xfade=transition=${trans[i - 1]}:duration=${X}:offset=${off}[${out}]`);
  t = t - X + (i === n ? END : shots[i][2]);
  prev = out;
}
const finish = film
  ? `[cut]fade=t=in:st=0:d=0.6,vignette=PI/5,noise=alls=3:allf=t,drawbox=x=0:y=0:w=iw:h=${Math.round((H - W / 2.39) / 2)}:color=black:t=fill,drawbox=x=0:y=ih-${Math.round((H - W / 2.39) / 2)}:w=iw:h=${Math.round((H - W / 2.39) / 2)}:color=black:t=fill[v]`
  : `[cut]fade=t=in:st=0:d=0.6,vignette=PI/6[v]`;
parts.push(finish);
args.push('-filter_complex', parts.join(';'), '-map', '[v]', '-an');
if (film) args.push('-c:v', 'libx264', '-preset', 'slow', '-crf', '21', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', 'logo/alrason-tanitim-filmi-1080p.mp4');
else args.push('-c:v', 'libx264', '-preset', 'slow', '-crf', '28', '-profile:v', 'high', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', 'public/media/hero.mp4');
execFileSync('ffmpeg', args, { stdio: 'inherit' });
if (!film) {
  execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', 'public/media/hero.mp4', '-c:v', 'libvpx-vp9', '-b:v', '0', '-crf', '38', '-row-mt', '1', '-an', 'public/media/hero.webm'], { stdio: 'inherit' });
  execFileSync('ffmpeg', ['-y', '-v', 'error', '-ss', '0.9', '-i', 'public/media/hero.mp4', '-frames:v', '1', '-q:v', '3', 'tmp/hero-first.jpg'], { stdio: 'inherit' });
}
console.log(mode, 'ok, length ≈', t.toFixed(1), 's');
