import { flagSvg } from '../data/flags';
// Tek küçük script: menü kapatma, harita, teklif formu, hero videosu.

// Mobil menü: linke tıklanınca popover kapansın
document.querySelectorAll<HTMLAnchorElement>('#mnav [data-close]').forEach((a) =>
  a.addEventListener('click', () => (document.getElementById('mnav') as HTMLElement & { hidePopover(): void })?.hidePopover())
);

// Harita: tıklayınca yüklensin (KVKK + hız)
document.querySelectorAll<HTMLElement>('[data-map]').forEach((box) => {
  box.querySelector('.map-load')?.addEventListener('click', () => {
    const f = document.createElement('iframe');
    f.src = box.dataset.map!;
    f.title = 'Google Maps';
    f.loading = 'lazy';
    f.referrerPolicy = 'no-referrer-when-downgrade';
    box.querySelector('.map-load')?.remove();
    box.querySelector('.corridor')?.remove();
    box.prepend(f);
  }, { once: true });
});

// Teklif formu → WhatsApp / e-posta (sunucu yok, veri saklanmaz) + canlı irsaliye önizlemesi
const form = document.getElementById('quote') as HTMLFormElement | null;
if (form) {
  const preview = form.querySelector<HTMLElement>('[data-preview]');
  const slipNo = form.querySelector<HTMLElement>('[data-slipno]');
  if (slipNo) slipNo.textContent = String(new Date().getDate()).padStart(2, '0') + String(new Date().getMonth() + 1).padStart(2, '0');
  const message = () => {
    const lines = [form.dataset.intro!, ''];
    const svc = form.querySelector<HTMLInputElement>('input[name=service]:checked');
    const legend = form.querySelector('legend')?.textContent;
    if (svc) lines.push(`${legend}: ${svc.value}`);
    form.querySelectorAll<HTMLInputElement>('.fld input').forEach((i) => {
      const label = i.closest('label')?.querySelector('span')?.textContent;
      if (i.value.trim()) lines.push(`${label}: ${i.value.trim()}`);
    });
    return lines.join('\n');
  };
  const render = () => { if (preview) preview.textContent = message(); };
  const validate = () => {
    let first: HTMLInputElement | null = null;
    form.querySelectorAll<HTMLInputElement>('input[required]').forEach((i) => {
      const bad = !i.value.trim();
      i.setAttribute('aria-invalid', String(bad));
      const err = i.parentElement?.querySelector('.err');
      if (err) err.textContent = bad ? form.dataset.req! : '';
      if (bad && !first) first = i;
    });
    (first as HTMLInputElement | null)?.focus();
    return !first;
  };
  form.addEventListener('input', (e) => {
    const el = e.target as HTMLInputElement;
    if (el.value?.trim()) { el.removeAttribute('aria-invalid'); const err = el.parentElement?.querySelector('.err'); if (err) err.textContent = ''; }
    render();
  });
  form.addEventListener('change', render);
  render();
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (validate()) window.open(`https://wa.me/${form.dataset.wa}?text=${encodeURIComponent(message())}`, '_blank', 'noopener');
  });
  form.querySelector('[data-mailto]')?.addEventListener('click', () => {
    if (validate()) location.href = `mailto:${form.dataset.mail}?subject=${encodeURIComponent(form.dataset.intro!)}&body=${encodeURIComponent(message())}`;
  });
}

// Hero videosu: poster çizildikten sonra başlar; veri tasarrufu / 2G-3G'de hiç inmez.
// Hareket azaltma tercihinde de oynar ama durdur/oynat düğmesi her zaman var (WCAG 2.2.2).
// Hero ekrandan çıkınca durur, geri gelince devam eder.
const vid = document.querySelector<HTMLVideoElement>('.hero-vid[data-src]');
const toggle = document.querySelector<HTMLButtonElement>('.vid-toggle');
if (vid) {
  const conn = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
  const slow = conn?.saveData || /^(slow-2g|2g|3g)$/.test(conn?.effectiveType ?? '');
  let userPaused = false;
  const load = () => {
    if (!vid.src) {
      const webm = vid.dataset.webm && vid.canPlayType('video/webm; codecs="vp9"') ? vid.dataset.webm : '';
      vid.src = webm || vid.dataset.src!;
      vid.addEventListener('playing', () => vid.classList.add('on'), { once: true });
    }
    vid.play().catch(() => {});
  };
  toggle?.removeAttribute('hidden');
  if (slow) { userPaused = true; toggle?.setAttribute('aria-pressed', 'true'); }
  else {
    const img = document.querySelector<HTMLImageElement>('.hero-img');
    const idle = (fn: () => void) => ('requestIdleCallback' in window ? requestIdleCallback(fn, { timeout: 2500 }) : setTimeout(fn, 1200));
    const go = () => (img?.decode().catch(() => {}) ?? Promise.resolve()).then(() => setTimeout(() => idle(load), 900));
    document.readyState === 'complete' ? go() : addEventListener('load', go, { once: true });
  }
  toggle?.addEventListener('click', () => {
    const play = vid.paused;
    userPaused = !play;
    play ? load() : vid.pause();
    toggle.setAttribute('aria-pressed', String(!play));
  });
  // sabit (sticky) hero'nun üstü kapanınca videoyu durdur
  let ticking = false;
  addEventListener('scroll', () => {
    if (ticking) return; ticking = true;
    requestAnimationFrame(() => {
      ticking = false;
      if (!vid.src || userPaused) return;
      const away = scrollY > innerHeight * 1.1;
      if (away && !vid.paused) vid.pause();
      else if (!away && vid.paused) vid.play().catch(() => {});
    });
  }, { passive: true });
}

// Başlık daktilosu: "Türkiye'den [bayrak] Almanya'ya" — silinip yeniden yazılır.
// Video durdurulunca o da durur; hareket azaltmada harf harf değil, tek seferde değişir.
const dest = document.querySelector<HTMLElement>('.dest[data-dests]');
if (dest) {
  const list = (JSON.parse(dest.dataset.dests!) as [string, string][]).map(([c, w]) => ({ w, f: flagSvg(c) }));
  const word = dest.querySelector<HTMLElement>('.dest-w')!;
  const flag = dest.querySelector<HTMLElement>('.flag')!;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const paused = () => document.querySelector('.vid-toggle')?.getAttribute('aria-pressed') === 'true';
  const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
  let i = 0;
  const setFlag = async (svg: string) => {
    flag.classList.add('swap'); await wait(180);
    flag.innerHTML = svg; flag.classList.remove('swap');
  };
  (async () => {
    if (document.readyState !== 'complete') await new Promise((r) => addEventListener('load', r, { once: true }));
    await wait(3500);
    dest.classList.add('typing');
    for (;;) {
      await wait(2200);
      while (paused() || document.hidden) await wait(600);
      const next = list[(i = (i + 1) % list.length)];
      if (calm) { await setFlag(next.f); word.textContent = next.w; continue; }
      const cur = [...(word.textContent || '')];
      while (cur.length) { cur.pop(); word.textContent = cur.join(''); await wait(42); }
      await setFlag(next.f);
      for (const ch of next.w) { word.textContent += ch; await wait(85 + Math.random() * 40); }
    }
  })();
}

// Hizmet galerileri: ilk görsel HTML'de; diğerleri kart ekrana yaklaşınca eklenir (ilk yükleme hafif kalsın).
// Ekrandayken 4,5 sn'de bir sıradaki görsel; ekran dışında ve video durdurulunca durur.
const SLIDE = 4500;
document.querySelectorAll<HTMLElement>('[data-gallery]').forEach((fig, n) => {
  const rest = JSON.parse(fig.dataset.gallery || '[]') as { src: string; srcset: string }[];
  const first = fig.querySelector('img')!;
  const dots = [...fig.querySelectorAll('.svc-dots i')];
  if (!rest.length) return;
  let imgs: HTMLImageElement[] = [first];
  let i = 0, timer = 0, visible = false;
  const show = (k: number) => {
    imgs[i].classList.remove('on'); dots[i]?.classList.remove('on');
    i = k;
    imgs[i].classList.add('on'); dots[i]?.classList.add('on');
  };
  const tick = () => {
    const paused = document.querySelector('.vid-toggle')?.getAttribute('aria-pressed') === 'true';
    if (visible && !paused && !document.hidden) show((i + 1) % imgs.length);
  };
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    fig.classList.toggle('run', visible);
    if (visible && !timer) {
      imgs = imgs.concat(rest.map((r) => {
        const im = new Image();
        im.src = r.src; im.srcset = r.srcset; im.sizes = first.sizes; im.alt = ''; im.width = 1200; im.height = 900;
        im.decoding = 'async'; im.setAttribute('aria-hidden', 'true');
        first.before(im);
        return im;
      }));
      // kartlar aynı anda değişmesin diye kaydır
      setTimeout(() => { tick(); timer = window.setInterval(tick, SLIDE); }, SLIDE - 1500 + n * 700);
    }
  }, { rootMargin: '300px 0px' }).observe(fig);
});
