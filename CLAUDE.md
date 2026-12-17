# Alrason Logistic — kurumsal site

Fethiye merkezli lojistik firması (ALRASON Import Export Lojistik Ltd. Şti.) için Astro statik site → Cloudflare Pages. Domain: alrasonlogistic.com (GoDaddy, henüz alınmadı).

## Kurallar
- Firma bilgisi tek yerde: `src/data/site.ts`. Metinler: `src/i18n/content.ts` (TR/EN/DE). Görseller: `src/data/media.ts`.
- Uydurma rakam, sertifika, referans, müşteri yorumu YOK. Teyitli tek rakam: 4 özmal araç (teyit bekliyor).
- Gümrük beyanı yaptığımızı iddia etme (müşavirle koordinasyon diyoruz). Depolama hizmeti yok.
- AI görseller "temsili" etiketiyle; firmanın gerçek filosu gibi sunma.
- Tasarım: siyah asfalt + krom + stop lambası kırmızısı; başlıklar Archivo wdth 125; bölüm etiketleri "KM ###" kilometre taşı. #830000/#BC0202 metin rengi olarak kullanılmaz.
- Animasyon JS'siz (CSS scroll-driven), tek küçük script `src/scripts/site.ts`. prefers-reduced-motion'a uy.
- Hedef: Lighthouse mobil 95+, CLS 0. Bitmeden `npm run build` + Lighthouse (dist üzerinde).

## Komutlar
- `npm run dev` / `npm run build` / `npm run preview`
- Logo varlıkları: `node scripts/logo-alpha.mjs`, `node scripts/logo-light.mjs` (Upscayl 4x çıktısından), OG: `node scripts/og.mjs`

## Açık sorular (Ömer'e / firmaya)
- Ticaret sicilindeki tam unvan (Logistik / Lojistik?)
- Araç sayısı ve tipleri, gerçek araç fotoğrafları
- WhatsApp numarası telefonla aynı mı, çalışma saatleri

## Demo (GitHub Pages)
- Link: https://ihatedevelopers.github.io/alrason-logistic/ (noindex). Repo: github.com/ihatedevelopers/alrason-logistic (public).
- Güncelleme: `npm run build:demo` → `dist/` içeriğini `gh-pages` dalına force push (scratchpad'de ayrı git ile). Normal `npm run build` gerçek domain içindir.
- Hizmet videoları: `node scripts/svc-video.mjs`; galeri görselleri (kullanılmıyor): `scripts/gallery.mjs`.
