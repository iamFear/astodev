import { instagramUrl, linkedinUrl, phone, salesEmail } from '../content/site';
import { htmlLang, routes, type Locale } from '../i18n/config';
import { getDictionary } from '../i18n';

const graph = (locale: Locale) => ({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': 'https://astodev.com/#organization',
      name: 'Astodev',
      url: 'https://astodev.com/',
      foundingDate: '2021',
      description: getDictionary(locale).siteDescription,
      logo: {
        '@type': 'ImageObject',
        '@id': 'https://astodev.com/#logo',
        url: 'https://astodev.com/astodev-logo.svg',
        contentUrl: 'https://astodev.com/astodev-logo.svg',
        caption: 'Astodev',
      },
      email: salesEmail,
      telephone: phone,
      sameAs: [instagramUrl, linkedinUrl],
      areaServed: { '@type': 'Country', name: 'Colombia' },
      address: { '@type': 'PostalAddress', addressLocality: 'Medellín', addressRegion: 'Antioquia', addressCountry: 'CO' },
      founder: { '@id': 'https://astodev.com/#daniel-burgoa' },
    },
    {
      '@type': 'Person',
      '@id': 'https://astodev.com/#daniel-burgoa',
      name: 'Daniel Burgoa',
      jobTitle: 'Founder & CEO',
      url: `https://astodev.com${routes.about[locale]}#daniel-burgoa`,
      image: {
        '@type': 'ImageObject',
        url: 'https://astodev.com/daniel-burgoa.webp',
        contentUrl: 'https://astodev.com/daniel-burgoa.webp',
        caption: getDictionary(locale).about.photoAlt,
      },
      homeLocation: { '@type': 'Place', name: 'Medellín, Colombia' },
      worksFor: { '@id': 'https://astodev.com/#organization' },
    },
    {
      '@type': 'WebSite',
      '@id': 'https://astodev.com/#website',
      url: 'https://astodev.com/',
      name: 'Astodev',
      inLanguage: htmlLang[locale],
      publisher: { '@id': 'https://astodev.com/#organization' },
    },
  ],
});

interface Props {
  locale: Locale;
}

export default function JsonLd({ locale }: Props) {
  // React no escapa como HTML el texto de <script>; «<» se codifica para que nada cierre la etiqueta.
  return <script type="application/ld+json">{JSON.stringify(graph(locale)).replace(/</g, '\\u003c')}</script>;
}
