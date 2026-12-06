import { ArrowUpRight, Compass, GitPullRequest, ScanLine } from 'lucide-react';
import Image from 'next/image';
import { ContactBanner } from '@/components/sections/contact-banner';
import { Technology } from '@/components/sections/technology';
import { PageIntro, SectionHead } from '@/components/ui/section-head';
import { site } from '@/config/site';
import type { Locale } from '@/i18n/routes';
import styles from './pages.module.css';

export function AboutPage({ locale }: { locale: Locale }) {
  const ru = locale === 'ru';
  const points = [
    {
      icon: ScanLine,
      title: ru ? 'Подход к разработке' : 'How I build',
      copy: ru
        ? 'Начинаю с реального сценария. Собираю первую полезную версию, проверяю её на основных задачах и документирую запуск, чтобы проект можно было поддерживать.'
        : 'Start with a real workflow. Build a useful first release, test the core tasks, and document deployment so the project can be maintained.',
    },
    {
      icon: GitPullRequest,
      title: ru ? 'Куда развиваюсь' : 'What I’m learning',
      copy: ru
        ? 'Углубляюсь в развёртывание сервисов, тестирование интеграций и разработку надёжных приложений на Python.'
        : 'I’m going deeper into service deployment, integration testing, and reliable Python applications.',
    },
    {
      icon: Compass,
      title: ru ? 'Что интересно сейчас' : 'Current interests',
      copy: ru
        ? 'Telegram как интерфейс для бизнеса, AI-помощники с понятными границами ответственности и инструменты, которые убирают ручную работу.'
        : 'Telegram as a business interface, AI assistants with clear limits, and tools that remove manual steps from everyday work.',
    },
  ];
  return (
    <div className="page-enter">
      <PageIntro
        label={ru ? 'Обо мне / Профиль' : 'About / Profile'}
        title={ru ? 'Технологии. Любопытство. Разработка.' : 'Technology. Curiosity. Development.'}
      />
      <div className={`shell ${styles.aboutBody}`}>
        <div className={styles.aboutCopy}>
          <p className="lead">
            {ru
              ? `Я — независимый разработчик под псевдонимом ${site.alias}. Занимаюсь созданием Telegram-ботов, веб-сервисов и автоматизацией задач с использованием Python и искусственного интеллекта.`
              : `I’m an independent developer working under the name ${site.alias}. I build Telegram bots and web services, and automate workflows with Python and AI.`}
          </p>
          <p>
            {ru
              ? 'Мне интересно создавать продукты, которые решают реальные проблемы, экономят время и помогают бизнесу работать эффективнее.'
              : 'I’m interested in making useful products that solve real problems, save time, and make businesses easier to run.'}
          </p>
          <p>
            {ru
              ? 'Постоянно изучаю новые технологии, развиваю собственные проекты и открыт к интересным задачам.'
              : 'I keep learning, developing my own projects, and taking on interesting problems.'}
          </p>
        </div>
        {site.photo ? (
          <Image
            className={styles.portrait}
            src={site.photo.src}
            width={site.photo.width}
            height={site.photo.height}
            alt={site.photo.alt[locale]}
            sizes="(max-width: 700px) 90vw, 36vw"
          />
        ) : (
          <div className={styles.signature}>
            <p className="eyebrow">{ru ? 'Независимая разработка' : 'Independent development'}</p>
            <p className={styles.signatureWord}>
              {site.name || site.alias}
              <ArrowUpRight aria-hidden="true" />
            </p>
          </div>
        )}
      </div>
      <section className="shell section" aria-labelledby="about-approach">
        <SectionHead
          id="about-approach"
          index={ru ? '01 / Практика' : '01 / Practice'}
          title={ru ? 'Как я работаю' : 'How I work'}
        />
        <div className={styles.principles}>
          {points.map(({ title, copy, icon: Icon }) => (
            <article key={title}>
              <Icon size={24} aria-hidden="true" />
              <h3>{title}</h3>
              <p>{copy}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="section section--seam" aria-labelledby="about-stack">
        <div className="shell">
          <SectionHead
            id="about-stack"
            index={ru ? '02 / Стек' : '02 / Toolkit'}
            title={ru ? 'Инструменты в работе' : 'Tools I work with'}
          />
          <Technology locale={locale} />
        </div>
      </section>
      <ContactBanner locale={locale} />
    </div>
  );
}
