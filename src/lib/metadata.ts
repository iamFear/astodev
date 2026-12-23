import type { Metadata } from 'next';
import { routes, type Locale } from '../i18n/config';
import { getDictionary } from '../i18n';
import type { PageKey } from '../i18n/types';

interface PageMeta {
  locale: Locale;
  title: string;
  description?: string;
  path: string;
  languages?: Record<Locale, string>;
  noindex?: boolean;
  absoluteTitle?: boolean;
}

export function pageMetadata({ locale, title, description, path, languages, noindex, absoluteTitle }: PageMeta): Metadata {
  const d = getDictionary(locale);
  const text = description ?? d.siteDescription;
  const fullTitle = absoluteTitle || title.includes('Astodev') ? title : `${title} · Astodev`;
  const image = { url: locale === 'es' ? '/astodev-social.png' : '/astodev-social-en.png', width: 1200, height: 630, alt: d.ogAlt };
  return {
    title: fullTitle,
    description: text,
    alternates: { canonical: path, languages: languages ? { es: languages.es, en: languages.en, 'x-default': languages.es } : undefined },
    robots: noindex ? { index: false, follow: true } : undefined,
    openGraph: { siteName: 'Astodev', title: fullTitle, description: text, url: path, type: 'website', locale: locale === 'es' ? 'es_CO' : 'en_US', images: [image] },
    twitter: { card: 'summary_large_image', title: fullTitle, description: text, images: [image] },
  };
}

export function routeMetadata(key: PageKey, locale: Locale): Metadata {
  const noindex = key === 'thanks' || key === 'thanksPartner';
  return pageMetadata({ locale, ...getDictionary(locale).meta[key], path: routes[key][locale], languages: routes[key], noindex, absoluteTitle: key === 'home' });
}
