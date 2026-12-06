import { ArrowDown } from 'lucide-react';
import { Calculator } from '@/components/calculator/calculator';
import { ContactBanner } from '@/components/sections/contact-banner';
import { ServicesGrid } from '@/components/sections/services';
import { Timeline } from '@/components/sections/timeline';
import { PageIntro, SectionHead } from '@/components/ui/section-head';
import { pages } from '@/i18n/content';
import type { Locale } from '@/i18n/routes';

export function ServicesPage({ locale }: { locale: Locale }) {
  const ru = locale === 'ru';
  return (
    <div className="page-enter">
      <PageIntro
        label={ru ? 'Услуги / Направления' : 'Services / Capabilities'}
        title={pages.services[locale].title}
        description={pages.services[locale].description}
      />
      <div className="shell page-bottom">
        <a className="text-link mb-4" href="#estimate">
          {ru ? 'Перейти к калькулятору' : 'Go to the calculator'}
          <ArrowDown aria-hidden="true" />
        </a>
        <ServicesGrid locale={locale} />
      </div>
      <section id="estimate" className="section section--seam" aria-labelledby="estimate-heading">
        <div className="shell">
          <SectionHead
            id="estimate-heading"
            index={ru ? '01 / Стоимость' : '01 / Cost'}
            title={ru ? 'Калькулятор проекта' : 'Project calculator'}
            description={
              ru
                ? 'Выберите параметры, чтобы оценить бюджет и сроки до первого разговора.'
                : 'Choose what you need to get a rough budget and timeline before we talk.'
            }
          />
          <Calculator locale={locale} />
        </div>
      </section>
      <section className="section section--seam" aria-labelledby="services-process">
        <div className="shell">
          <SectionHead
            id="services-process"
            index={ru ? '02 / Процесс' : '02 / Process'}
            title={ru ? 'От задачи до запуска' : 'From brief to launch'}
          />
          <Timeline locale={locale} />
        </div>
      </section>
      <ContactBanner locale={locale} />
    </div>
  );
}
