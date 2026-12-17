// Tek gerçek kaynak: firma bilgileri burada. Adres/telefon değişirse sadece burayı düzelt.
export const site = {
  url: 'https://alrasonlogistic.com',
  brand: 'Alrason',
  // TODO(Ömer): ticaret sicilindeki tam unvanı teyit et (logo "Logistik", eski taslak "Lojistik").
  legalName: 'ALRASON Import Export Lojistik Ltd. Şti.',
  phone: '+905550308866',
  phoneDisplay: '+90 555 030 88 66',
  whatsapp: '905550308866',
  email: 'alrasonlojistik@gmail.com',
  address: {
    street: 'Taşyaka Mah. 256 (PZY) Sk. No: 11 İç Kapı No: 11',
    locality: 'Fethiye',
    region: 'Muğla',
    country: 'TR',
    countryName: 'Türkiye',
  },
  // TODO(Ömer): araç sayısını firmaya teyit ettir (eski taslakta 4 özmal araç).
  ownedVehicles: 4,
  mapsQuery: 'Taşyaka Mahallesi 256 Sokak No 11 Fethiye Muğla',
} as const;

export const waLink = (text: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
export const telLink = `tel:${site.phone}`;
export const mailLink = `mailto:${site.email}`;
