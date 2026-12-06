import type { ReactNode } from 'react';
import { Brand } from '@/components/ui/brand';
import { projects } from '@/data/projects';
import { common } from '@/i18n/content';
import type { Locale } from '@/i18n/routes';
import { ScrollTools } from './scroll-tools';
import { SiteFooter } from './site-footer';
import { SiteHeader } from './site-header';

export function SiteFrame({ locale, children }: { locale: Locale; children: ReactNode }) {
  return (
    <div className="site-frame">
      <a href="#content" className="skip-link">
        {common[locale].skip}
      </a>
      <SiteHeader
        locale={locale}
        brand={<Brand locale={locale} />}
        projects={projects.map(({ slug, name }) => ({ path: `/projects/${slug}`, label: name }))}
      />
      <ScrollTools locale={locale} />
      <main className="site-main" id="content" tabIndex={-1}>
        {children}
      </main>
      <SiteFooter locale={locale} />
    </div>
  );
}
