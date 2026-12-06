import type { MetadataRoute } from 'next';
import { projects } from '@/data/projects';
import { localeHref, locales, navigation } from '@/i18n/routes';
import { allowIndexing, siteOrigin } from '@/lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = siteOrigin();
  if (!allowIndexing(origin)) return [];
  const paths = [
    ...navigation.map(({ path }) => path),
    '/privacy',
    ...projects.map(({ slug }) => `/projects/${slug}`),
  ];
  return paths.flatMap((path) =>
    locales.map((locale) => ({
      url: `${origin}${localeHref(locale, path)}`,
      alternates: {
        languages: {
          ru: `${origin}${localeHref('ru', path)}`,
          en: `${origin}${localeHref('en', path)}`,
          'x-default': `${origin}${localeHref('ru', path)}`,
        },
      },
    })),
  );
}
