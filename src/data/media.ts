// Görsel/video yolları (Google Flow ile üretildi, Upscayl 4x, `node scripts/media.mjs`).
// Hepsi temsili: firmanın gerçek araç fotoğrafları gelince değiştir.
type HeroMedia = { poster: string; posterSet: string; posterMobile: string; video?: string; videoWebm?: string } | null;
type Img = { src: string; srcset: string; w: number; h: number } | null;

const img = (n: string): Img => ({
  src: `/media/${n}-1600.webp`,
  srcset: `/media/${n}-600.webp 600w, /media/${n}-900.webp 900w, /media/${n}-1600.webp 1600w`,
  w: 1600,
  h: 900,
});

// Hizmet kartı videoları (4:3, içinde geçişli dikişsiz döngü): `node scripts/svc-video.mjs`
export const svcVideos: Record<string, { video: string; poster: string }> = {
  '01': { video: '/media/svc-01.mp4', poster: '/media/svc-01.webp' },
  '02': { video: '/media/svc-02.mp4', poster: '/media/svc-02.webp' },
  '03': { video: '/media/svc-03.mp4', poster: '/media/svc-03.webp' },
};

export const media: { hero: HeroMedia; fleet: Img; services: Record<string, Img> } = {
  hero: {
    poster: '/media/hero-1600.webp',
    posterSet: '/media/hero-1600.webp 1600w, /media/hero-2400.webp 2400w',
    posterMobile: '/media/hero-mobile.webp',
    video: '/media/hero.mp4', // node scripts/film.mjs hero
    videoWebm: '/media/hero.webm',
  },
  fleet: img('fleet'),
  // hizmet sırasıyla: yurt içi, Avrupa, ithalat-ihracat
  services: { '01': img('mountain'), '02': img('bridge'), '03': img('dock') },
};

// fleet: assets-src/flow/cine-1.webp (Upscayl 4x) — tek tır, '04' ile çelişmesin diye
