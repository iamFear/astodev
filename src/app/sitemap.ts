import type { MetadataRoute } from 'next';
import { siteUrl } from '../content/site';
import { blogPath, locales, routes } from '../i18n/config';
import { getPosts } from '../lib/blog';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [routes.home, routes.services, routes.work, routes.pricing, routes.partners, routes.about, routes.contact];
  return [
    ...pages.flatMap((route) =>
      locales.map((locale) => ({
        url: `${siteUrl}${route[locale]}`,
        alternates: { languages: { es: `${siteUrl}${route.es}`, en: `${siteUrl}${route.en}`, 'x-default': `${siteUrl}${route.es}` } },
      })),
    ),
    { url: `${siteUrl}${blogPath}` },
    ...getPosts().map((post) => ({ url: `${siteUrl}/blog/${encodeURIComponent(post.slug)}/`, lastModified: post.date })),
  ];
}
