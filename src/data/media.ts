// Görsel/video yolları. Flow ile üretilen dosyalar public/media altına gelince burayı doldur.
type HeroMedia = { poster: string; posterMobile: string; video?: string } | null;
type Img = { src: string; w: number; h: number } | null;

export const media: { hero: HeroMedia; fleet: Img; services: Record<string, Img> } = {
  hero: null,
  fleet: null,
  services: {},
};
