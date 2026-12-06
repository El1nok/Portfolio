import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { Reveal } from '@/components/animations/reveal';
import { ProjectGrid } from '@/components/projects/project-grid';
import { ContactBanner } from '@/components/sections/contact-banner';
import { Hero } from '@/components/sections/hero';
import { ServicesGrid } from '@/components/sections/services';
import { Technology } from '@/components/sections/technology';
import { Timeline } from '@/components/sections/timeline';
import { SectionHead } from '@/components/ui/section-head';
import { site } from '@/config/site';
import { projects } from '@/data/projects';
import { localeHref, type Locale } from '@/i18n/routes';
import styles from './pages.module.css';

export function HomePage({ locale }: { locale: Locale }) {
  const ru = locale === 'ru';
  return (
    <div className="page-enter">
      <Hero locale={locale} />
      <section
        className={`shell section ${styles.featured}`}
        id="selected-work"
        aria-labelledby="home-projects"
      >
        <SectionHead
          id="home-projects"
          index={ru ? '01 / Портфолио' : '01 / Portfolio'}
          title={ru ? 'Избранные проекты' : 'Selected work'}
        >
          <Link className="text-link" href={localeHref(locale, '/projects')}>
            {ru ? 'Все проекты' : 'All projects'} <ArrowUpRight aria-hidden="true" />
          </Link>
        </SectionHead>
        <Reveal>
          <ProjectGrid locale={locale} items={projects.slice(0, 2)} showIntro={false} />
        </Reveal>
      </section>
      <section className="section section--seam" aria-labelledby="home-services">
        <div className="shell">
          <SectionHead
            id="home-services"
            index={ru ? '02 / Услуги' : '02 / Services'}
            title={ru ? 'Чем могу помочь' : 'What I can build'}
          >
            <Link className="text-link" href={localeHref(locale, '/services')}>
              {ru ? 'Все услуги и калькулятор' : 'All services & estimate'}{' '}
              <ArrowUpRight aria-hidden="true" />
            </Link>
          </SectionHead>
          <Reveal>
            <ServicesGrid locale={locale} compact />
          </Reveal>
        </div>
      </section>
      <section className="section section--seam" aria-labelledby="home-stack">
        <div className="shell">
          <SectionHead
            id="home-stack"
            index={ru ? '03 / Инструменты' : '03 / Toolkit'}
            title={ru ? 'Технологический стек' : 'The toolkit'}
            description={
              ru
                ? 'Что использую в проектах, что изучаю и что хочу попробовать дальше.'
                : 'What I use in projects, what I’m learning, and what I plan to try next.'
            }
          />
          <Reveal>
            <Technology locale={locale} />
          </Reveal>
        </div>
      </section>
      <section className="section section--seam" aria-labelledby="home-process">
        <div className="shell">
          <SectionHead
            id="home-process"
            index={ru ? '04 / Процесс' : '04 / Process'}
            title={ru ? 'От задачи до запуска' : 'From brief to launch'}
          />
          <Reveal>
            <Timeline locale={locale} />
          </Reveal>
        </div>
      </section>
      <section className="section section--seam" aria-labelledby="home-about">
        <div className={`shell ${styles.aboutTeaser}`}>
          <SectionHead
            id="home-about"
            index={ru ? '05 / Обо мне' : '05 / About'}
            title={ru ? 'Технологии. Любопытство. Разработка.' : 'Technology. Curiosity. Development.'}
          />
          <div>
            <p className="lead">
              {ru
                ? `Я — независимый разработчик ${site.name || site.alias}. Мне интересно делать инструменты, которые экономят время и помогают бизнесу работать эффективнее.`
                : `I’m ${site.name || site.alias}, an independent developer. I like building tools that save people time and make businesses easier to run.`}
            </p>
            <Link className="text-link" href={localeHref(locale, '/about')}>
              {ru ? 'Подробнее обо мне' : 'More about me'} <ArrowUpRight aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
      <ContactBanner locale={locale} />
    </div>
  );
}
