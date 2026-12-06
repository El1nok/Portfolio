import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  FlaskConical,
  Github,
  Layers3,
  Sparkles,
} from 'lucide-react';

import type { Locale, Localized } from '@/i18n/routes';
import { localeHref } from '@/i18n/routes';
import { isValidProjectLink, projects, type Project, type ProjectStatus } from '@/data/projects';

import { ProjectArtwork } from './project-artwork';
import styles from './project-detail.module.css';

interface ProjectDetailProps {
  locale: Locale;
  project: Project;
}

const copy: Record<
  Locale,
  {
    back: string;
    status: string;
    stack: string;
    problem: string;
    functionality: string;
    architecture: string;
    screenshots: string;
    conceptual: string;
    sourceReviewed: string;
    proposed: string;
    next: string;
    github: string;
    live: string;
    noLinks: string;
    functionalityTitle: string;
    architectureTitle: string;
    evidenceTitle: string;
    links: string;
    projectLinksLabel: string;
    localScreenshot: string;
  }
> = {
  ru: {
    back: 'Все проекты',
    status: 'Статус',
    stack: 'Стек',
    problem: 'Задача',
    functionality: 'Функциональность',
    architecture: 'Архитектура',
    screenshots: 'Демонстрация',
    conceptual: 'Концептуальный макет · цифры и состояния иллюстративны',
    sourceReviewed: 'Сверено по исходникам',
    proposed: 'Предложенная функциональность',
    next: 'Следующий проект',
    github: 'Исходный код',
    live: 'Открыть демо',
    noLinks: 'Публичные ссылки не предоставлены.',
    functionalityTitle: 'что проект должен делать',
    architectureTitle: 'Продуманный путь от ввода к результату.',
    evidenceTitle: 'Скриншоты и демонстрация.',
    links: 'Ссылки',
    projectLinksLabel: 'Ссылки проекта',
    localScreenshot: 'ЛОКАЛЬНЫЙ СКРИНШОТ',
  },
  en: {
    back: 'All projects',
    status: 'Status',
    stack: 'Stack',
    problem: 'The problem',
    functionality: 'Functionality',
    architecture: 'Architecture',
    screenshots: 'Demonstration',
    conceptual: 'Conceptual mockup · figures and states are illustrative',
    sourceReviewed: 'Source-reviewed',
    proposed: 'Proposed functionality',
    next: 'Next project',
    github: 'Source code',
    live: 'Open demo',
    noLinks: 'No public links were provided.',
    functionalityTitle: 'what it needs to do',
    architectureTitle: 'A considered path from input to outcome.',
    evidenceTitle: 'Screenshots and demonstration.',
    links: 'Links',
    projectLinksLabel: 'Project links',
    localScreenshot: 'LOCAL SCREENSHOT',
  },
};

const statusIcon: Record<ProjectStatus, typeof CheckCircle2> = {
  implemented: CheckCircle2,
  'in-development': FlaskConical,
  concept: Sparkles,
};

function localized<T>(value: Localized<T>, locale: Locale): T {
  return value[locale] ?? value.en;
}

function ExternalProjectLink({
  href,
  icon,
  label,
  projectName,
}: {
  href: string;
  icon: 'github' | 'external';
  label: string;
  projectName: string;
}) {
  const Icon = icon === 'github' ? Github : ExternalLink;
  return (
    <a
      className={styles.projectLink}
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={`${label} — ${projectName}`}
    >
      <Icon size={15} strokeWidth={1.6} aria-hidden="true" />
      <span>{label}</span>
    </a>
  );
}

export function ProjectDetail({ locale, project }: ProjectDetailProps) {
  const text = copy[locale];
  const statusLabel = localized(project.statusLabel, locale);
  const category = localized(project.category, locale);
  const problem = localized(project.problem, locale);
  const architecture = localized(project.architecture, locale);
  const Icon = statusIcon[project.status];
  const currentIndex = projects.findIndex((item) => item.slug === project.slug);
  const nextProject = currentIndex >= 0 ? projects[(currentIndex + 1) % projects.length] : undefined;
  const github = isValidProjectLink(project.links?.github) ? project.links.github : undefined;
  const live = isValidProjectLink(project.links?.live) ? project.links.live : undefined;

  return (
    <article className={`shell ${styles.shell}`}>
      <Link className={styles.backLink} href={localeHref(locale, '/projects')}>
        <ArrowLeft size={15} strokeWidth={1.6} aria-hidden="true" />
        <span>{text.back}</span>
      </Link>

      <header className={styles.hero}>
        <div className={styles.heroCopy}>
          <div className={styles.metaLine}>
            <span className="eyebrow">{category}</span>
            <span className={`${styles.status} ${styles[`status${project.status}`]}`}>
              <Icon size={14} strokeWidth={1.7} aria-hidden="true" />
              {statusLabel}
            </span>
          </div>
          <h1>{project.name}</h1>
          <p>{localized(project.description, locale)}</p>
        </div>
        <div className={styles.heroAside}>
          <span className={styles.heroAsideLabel}>{text.status}</span>
          <strong>{statusLabel}</strong>
          <span>
            {project.verification.level === 'source-reviewed' ? text.sourceReviewed : text.proposed}
          </span>
        </div>
      </header>

      <ProjectArtwork project={project} locale={locale} className={styles.heroArtwork} />

      <div className={styles.disclosure}>
        <Icon size={15} strokeWidth={1.7} aria-hidden="true" />
        <span>{localized(project.verification.note, locale)}</span>
      </div>

      <div className={styles.contentGrid}>
        <section className={styles.contentSection} aria-labelledby="problem-heading">
          <span className="eyebrow">01 / {text.problem}</span>
          <h2 id="problem-heading">{problem}</h2>
        </section>
        <aside className={styles.specs}>
          <div className={styles.specBlock}>
            <span className={styles.specLabel}>{text.stack}</span>
            <div className={styles.stack}>
              {project.stack.map((technology) => (
                <span key={technology}>{technology}</span>
              ))}
            </div>
          </div>
          <div className={styles.specBlock}>
            <span className={styles.specLabel}>SLUG</span>
            <code>/{project.slug}</code>
          </div>
        </aside>
      </div>

      <section className={styles.functionalitySection} aria-labelledby="functionality-heading">
        <div className={styles.sectionHeading}>
          <span className="eyebrow">02 / {text.functionality}</span>
          <h2 id="functionality-heading">
            {project.name} <span>— {text.functionalityTitle}</span>
          </h2>
        </div>
        <div className={styles.functionalityGrid}>
          {project.functionality.map((item, index) => (
            <div className={styles.functionalityItem} key={`${project.slug}-function-${index}`}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <p>{localized(item, locale)}</p>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.architectureSection} aria-labelledby="architecture-heading">
        <div className={styles.architectureMark} aria-hidden="true">
          <Layers3 size={27} strokeWidth={1.15} />
        </div>
        <div>
          <span className="eyebrow">03 / {text.architecture}</span>
          <h2 id="architecture-heading">{text.architectureTitle}</h2>
          <p>{architecture}</p>
        </div>
      </section>

      <section className={styles.evidenceSection} aria-labelledby="evidence-heading">
        <div className={styles.sectionHeading}>
          <span className="eyebrow">04 / {text.screenshots}</span>
          <h2 id="evidence-heading">{text.evidenceTitle}</h2>
        </div>
        <div className={styles.evidenceGrid}>
          <div className={styles.evidenceCard}>
            <ProjectArtwork project={project} locale={locale} compact />
            <span className={styles.evidenceCaption}>
              {project.screenshots?.length ? text.localScreenshot : text.conceptual}
            </span>
          </div>
          {project.verification.level === 'source-reviewed' ? (
            <div className={styles.confirmedCard}>
              <span className={styles.confirmedHeading}>
                <CheckCircle2 size={15} /> {text.sourceReviewed}
              </span>
              <ul>
                {project.verification.confirmed.map((item, index) => (
                  <li key={`${project.slug}-confirmed-${index}`}>{localized(item, locale)}</li>
                ))}
              </ul>
            </div>
          ) : (
            <div className={styles.confirmedCard}>
              <span className={styles.confirmedHeading}>
                <Sparkles size={15} /> {text.proposed}
              </span>
              <p>{localized(project.verification.note, locale)}</p>
              <span className={styles.illustrativeNote}>{text.conceptual}</span>
            </div>
          )}
        </div>
      </section>

      <section
        className={styles.linksSection}
        aria-label={`${text.projectLinksLabel} — ${project.name}`}
      >
        <div>
          <span className="eyebrow">05 / {text.links}</span>
          {!github && !live ? <p>{text.noLinks}</p> : null}
        </div>
        <div className={styles.projectLinks}>
          {github ? (
            <ExternalProjectLink
              href={github}
              icon="github"
              label={text.github}
              projectName={project.name}
            />
          ) : null}
          {live ? (
            <ExternalProjectLink
              href={live}
              icon="external"
              label={text.live}
              projectName={project.name}
            />
          ) : null}
        </div>
      </section>

      {nextProject ? (
        <Link className={styles.nextProject} href={localeHref(locale, `/projects/${nextProject.slug}`)}>
          <span>
            <small>{text.next}</small>
            <strong>{nextProject.name}</strong>
          </span>
          <ArrowRight size={22} strokeWidth={1.3} aria-hidden="true" />
        </Link>
      ) : null}
    </article>
  );
}
