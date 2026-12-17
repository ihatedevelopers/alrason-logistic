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

// Hizmet galerileri (4:3, `node scripts/gallery.mjs`): her hizmette sırayla değişir.
const g = (n: string) => ({
  src: `/media/g-${n}-1200.webp`,
  srcset: `/media/g-${n}-800.webp 800w, /media/g-${n}-1200.webp 1200w, /media/g-${n}-1800.webp 1800w`,
});
export const galleries: Record<string, { src: string; srcset: string }[]> = {
  '01': ['coast', 'mountain', 'istanbul', 'drone'].map(g),
  '02': ['alps', 'bridge', 'border', 'aerial'].map(g),
  '03': ['port', 'dock', 'doors'].map(g),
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
