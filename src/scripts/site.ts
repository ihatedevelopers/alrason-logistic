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
    box.prepend(f);
  }, { once: true });
});

// Teklif formu → WhatsApp / e-posta (sunucu yok, veri saklanmaz)
const form = document.getElementById('quote') as HTMLFormElement | null;
if (form) {
  const compose = () => {
    let ok = true;
    form.querySelectorAll<HTMLInputElement>('input[required]').forEach((i) => {
      const bad = !i.value.trim();
      i.setAttribute('aria-invalid', String(bad));
      if (bad && ok) { i.focus(); ok = false; }
    });
    if (!ok) return null;
    const lines = [form.dataset.intro!, ''];
    form.querySelectorAll<HTMLInputElement>('input').forEach((i) => {
      const label = i.closest('label')?.querySelector('span')?.textContent;
      if (i.value.trim()) lines.push(`${label}: ${i.value.trim()}`);
    });
    return lines.join('\n');
  };
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const msg = compose();
    if (msg) window.open(`https://wa.me/${form.dataset.wa}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
  });
  form.querySelector('[data-mailto]')?.addEventListener('click', () => {
    const msg = compose();
    if (msg) location.href = `mailto:${form.dataset.mail}?subject=${encodeURIComponent(form.dataset.intro!)}&body=${encodeURIComponent(msg)}`;
  });
  form.addEventListener('input', (e) => (e.target as HTMLElement).removeAttribute('aria-invalid'));
}

// Hero videosu: sayfa yüklendikten sonra başlar (veri tasarrufu açıksa hiç inmez).
// Hareket azaltma tercihinde de oynar ama durdur/oynat düğmesi her zaman var (WCAG 2.2.2).
const vid = document.querySelector<HTMLVideoElement>('.hero-vid[data-src]');
const toggle = document.querySelector<HTMLButtonElement>('.vid-toggle');
if (vid) {
  const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  if (!conn?.saveData) {
    const start = () => {
      const webm = vid.dataset.webm && vid.canPlayType('video/webm; codecs="vp9"') ? vid.dataset.webm : '';
      vid.src = webm || vid.dataset.src!;
      vid.addEventListener('playing', () => { vid.classList.add('on'); toggle?.removeAttribute('hidden'); }, { once: true });
      vid.play().catch(() => {});
    };
    if (document.readyState === 'complete') setTimeout(start, 300);
    else addEventListener('load', () => setTimeout(start, 300), { once: true });
    toggle?.addEventListener('click', () => {
      const paused = vid.paused;
      paused ? vid.play() : vid.pause();
      toggle.setAttribute('aria-pressed', String(!paused));
    });
  }
}
