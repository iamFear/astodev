export const locales = ['es', 'en'] as const;
export type Locale = (typeof locales)[number];

export const htmlLang: Record<Locale, string> = { es: 'es-CO', en: 'en' };

export const routes = {
  home: { es: '/', en: '/en/' },
  services: { es: '/servicios/', en: '/en/services/' },
  work: { es: '/proyectos/', en: '/en/work/' },
  pricing: { es: '/precios/', en: '/en/pricing/' },
  about: { es: '/nosotros/', en: '/en/about/' },
  partners: { es: '/partners/', en: '/en/partners/' },
  contact: { es: '/contacto/', en: '/en/contact/' },
  thanks: { es: '/gracias/', en: '/en/thanks/' },
  thanksPartner: { es: '/gracias-partner/', en: '/en/thanks-partner/' },
} as const;

export type RouteKey = keyof typeof routes;

// El blog solo existe en español.
export const blogPath = '/blog/';

export function equivalentPath(path: string, locale: Locale): string {
  const clean = path.endsWith('/') ? path : `${path}/`;
  const match = Object.values(routes).find((route) => route.es === clean || route.en === clean);
  return match ? match[locale] : routes.home[locale];
}
