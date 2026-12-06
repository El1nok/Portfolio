import type { Metadata } from 'next';
import { publicContacts, site } from '@/config/site';
import { localeHref, type Locale } from '@/i18n/routes';

export function siteOrigin(raw = process.env.SITE_URL): string | undefined {
  if (!raw) return;
  try {
    const url = new URL(raw);
    if (
      !['https:', 'http:'].includes(url.protocol) ||
      url.username ||
      url.password ||
      url.pathname !== '/' ||
      url.search ||
      url.hash
    )
      return;
    return url.origin;
  } catch {
    return;
  }
}

export function allowIndexing(origin = siteOrigin()): origin is string {
  return Boolean(origin) && (!process.env.VERCEL_ENV || process.env.VERCEL_ENV === 'production');
}

export function makeMetadata(
  locale: Locale,
  path: string,
  title: string,
  description: string,
): Metadata {
  const origin = siteOrigin();
  const url = origin ? `${origin}${localeHref(locale, path)}` : undefined;
  const ru = locale === 'ru';
  const fullTitle = path === '/' ? `${site.alias} — ${title}` : `${title} · ${site.alias}`;
  return {
    title: fullTitle,
    description,
    ...(origin
      ? {
          metadataBase: new URL(origin),
          alternates: {
            canonical: url,
            languages: {
              ru: `${origin}${localeHref('ru', path)}`,
              en: `${origin}${localeHref('en', path)}`,
              'x-default': `${origin}${localeHref('ru', path)}`,
            },
          },
        }
      : {}),
    ...(!allowIndexing(origin) ? { robots: { index: false, follow: false } } : {}),
    openGraph: {
      type: 'website',
      siteName: site.alias,
      title: fullTitle,
      description,
      url,
      locale: ru ? 'ru_RU' : 'en_US',
      alternateLocale: ru ? ['en_US'] : ['ru_RU'],
      images: origin ? [{ url: '/og', width: 1200, height: 630, alt: site.alias }] : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: origin ? ['/og'] : undefined,
    },
    icons: { icon: '/icon.svg' },
  };
}

export function personSchema(locale: Locale) {
  const origin = siteOrigin();
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: site.name || site.alias,
    ...(site.name ? { alternateName: site.alias } : {}),
    jobTitle: locale === 'ru' ? 'Независимый разработчик' : 'Independent developer',
    description: site.tagline[locale],
    ...(origin ? { url: `${origin}${localeHref(locale, '/')}` } : {}),
    sameAs: publicContacts()
      .filter(({ id }) => id !== 'email')
      .map(({ href }) => href),
  }).replace(/</g, '\\u003c');
}
