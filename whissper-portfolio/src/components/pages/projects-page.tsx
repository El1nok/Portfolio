import { ProjectGrid } from '@/components/projects/project-grid';
import { ContactBanner } from '@/components/sections/contact-banner';
import { PageIntro } from '@/components/ui/section-head';
import { pages } from '@/i18n/content';
import type { Locale } from '@/i18n/routes';

export function ProjectsPage({ locale }: { locale: Locale }) {
  const ru = locale === 'ru';
  return (
    <div className="page-enter">
      <PageIntro
        label={ru ? 'Портфолио / Индекс' : 'Portfolio / Index'}
        title={pages.projects[locale].title}
        description={pages.projects[locale].description}
      />
      <div className="shell page-bottom">
        <ProjectGrid locale={locale} showIntro={false} />
      </div>
      <ContactBanner locale={locale} />
    </div>
  );
}
