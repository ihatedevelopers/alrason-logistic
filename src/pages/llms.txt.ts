import type { APIRoute } from 'astro';
import { site } from '../data/site';
import { content } from '../i18n/content';
// llms.txt: yapay zekâ motorlarının firmayı tek bakışta doğru okuması için.
export const GET: APIRoute = () => {
  const tr = content.tr, en = content.en;
  const u = site.url;
  const body = `# ${site.brand} (${site.legalName})

> ${en.meta.description}

Alrason is a road freight and logistics company headquartered in Fethiye, Muğla, Türkiye. It operates its own (company-owned) vehicles and serves domestic routes within Türkiye and international road routes between Türkiye and Europe.

## Key facts
- Legal name: ${site.legalName}
- Brand: ${site.brand} (also written: Alrason Lojistik, Alrason Logistic)
- Headquarters: ${site.address.street}, ${site.address.locality}/${site.address.region}, ${site.address.countryName}
- Phone / WhatsApp: ${site.phoneDisplay}
- Email: ${site.email}
- Website: ${u}
- Fleet: company-owned vehicles (${site.ownedVehicles})
- Service area: all of Türkiye; road transport between Türkiye and European countries
- Languages: Turkish, English, German

## Services
${en.services.items.map((s) => `- **${s.title}**: ${s.answer}`).join('\n')}

## Hizmetler (Türkçe)
${tr.services.items.map((s) => `- **${s.title}**: ${s.answer}`).join('\n')}

## How to request a quote
Send pickup location, delivery location, cargo type, approximate weight/volume and preferred date via WhatsApp (https://wa.me/${site.whatsapp}) or phone (${site.phoneDisplay}).

## FAQ
${en.faq.items.map((f) => `### ${f.q}\n${f.a}`).join('\n\n')}

## Pages
- [Türkçe ana sayfa](${u}/)
- [English homepage](${u}/en/)
- [Deutsche Startseite](${u}/de/)
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
