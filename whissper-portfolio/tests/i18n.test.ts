import { describe, expect, it, vi } from 'vitest';
import { isCurrentPage, localeHref, navigation } from '@/i18n/routes';
import { allowIndexing, makeMetadata, personSchema, siteOrigin } from '@/lib/seo';

const origin = 'https://portfolio.example';

describe('localized routes and metadata', () => {
  it('switches between both versions without changing the route, query, or fragment', () => {
    for (const { path } of navigation) {
      expect(localeHref('ru', localeHref('en', path))).toBe(path);
    }
    expect(localeHref('en', '/projects/risk-radar')).toBe('/en/projects/risk-radar');
    expect(localeHref('ru', '/en/contact?estimate=1&type=web#content')).toBe(
      '/contact?estimate=1&type=web#content',
    );
    expect(localeHref('en', '/services#estimate')).toBe('/en/services#estimate');
    expect(localeHref('ru', '/en?ref=portfolio')).toBe('/?ref=portfolio');
  });

  it('highlights only the current navigation group', () => {
    expect(isCurrentPage('/en/projects/risk-radar', '/projects')).toBe(true);
    expect(isCurrentPage('/en/projects/risk-radar', '/')).toBe(false);
    expect(isCurrentPage('/en/projects-preview', '/projects')).toBe(false);
  });

  it('validates the public origin and disables indexing on previews', () => {
    expect(siteOrigin(`${origin}/`)).toBe(origin);
    expect(siteOrigin(`${origin}/contact`)).toBeUndefined();
    expect(siteOrigin('invalid')).toBeUndefined();
    expect(siteOrigin('ftp://portfolio.example')).toBeUndefined();
    vi.stubEnv('VERCEL_ENV', 'preview');
    try {
      expect(allowIndexing(origin)).toBe(false);
    } finally {
      vi.unstubAllEnvs();
    }
  });

  it('points canonical and language alternates at the right URLs without query data', () => {
    vi.stubEnv('SITE_URL', origin);
    vi.stubEnv('VERCEL_ENV', 'production');
    try {
      const metadata = makeMetadata('en', '/projects/risk-radar', 'Risk Radar', 'Concept');
      expect(metadata.alternates).toEqual({
        canonical: `${origin}/en/projects/risk-radar`,
        languages: {
          ru: `${origin}/projects/risk-radar`,
          en: `${origin}/en/projects/risk-radar`,
          'x-default': `${origin}/projects/risk-radar`,
        },
      });
      expect(JSON.parse(personSchema('ru'))).toMatchObject({
        '@type': 'Person',
        name: 'WHISSPER',
        url: `${origin}/`,
      });
    } finally {
      vi.unstubAllEnvs();
    }
  });
});
