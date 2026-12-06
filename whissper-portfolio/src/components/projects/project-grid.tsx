import Link from 'next/link';
import { ArrowUpRight, CheckCircle2, ExternalLink, FlaskConical, Github, Sparkles } from 'lucide-react';

import { isValidProjectLink, projects, type Project, type ProjectStatus } from '@/data/projects';
import type { Locale, Localized } from '@/i18n/routes';
import { localeHref } from '@/i18n/routes';

import { ProjectArtwork } from './project-artwork';
import styles from './project-grid.module.css';

interface ProjectGridProps {
  locale: Locale;
  items?: Project[];
  className?: string;
  heading?: Localized<string>;
  intro?: Localized<string>;
  showIntro?: boolean;
  headingLevel?: 2 | 3;
}

const defaultCopy: Record<
  Locale,
  {
    eyebrow: string;
    heading: string;
    intro: string;
    details: string;
    github: string;
    live: string;
    stack: string;
    catalogueLabel: string;
  }
> = {
  ru: {
    eyebrow: 'SELECTED WORK',
    heading: 'Проекты, собранные вокруг задачи.',
    intro:
      'Реализованный Telegram-магазин и новые направления, где интерфейс помогает быстро увидеть суть продукта.',
    details: 'Подробнее',
    github: 'GitHub',
    live: 'Live Demo',
    stack: 'Технологический стек',
    catalogueLabel: 'Каталог проектов',
  },
  en: {
    eyebrow: 'SELECTED WORK',
    heading: 'Projects built around the problem.',
    intro:
      'A source-reviewed Telegram shop and new directions where the interface makes the product legible at a glance.',
    details: 'View project',
    github: 'GitHub',
    live: 'Live Demo',
    stack: 'Technology stack',
    catalogueLabel: 'Project catalogue',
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

function ProjectExternalLink({
  href,
  icon,
  label,
  projectName,
}: {
  href: string;
  icon: 'github' | 'live';
  label: string;
  projectName: string;
}) {
  const Icon = icon === 'github' ? Github : ExternalLink;
  return (
    <a
      className={styles.externalLink}
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={`${label} — ${projectName}`}
    >
      <Icon size={13} strokeWidth={1.6} aria-hidden="true" />
      <span>{label}</span>
    </a>
  );
}

export function ProjectGrid({
  locale,
  items = projects,
  className,
  heading,
  intro,
  showIntro = true,
  headingLevel = 3,
}: ProjectGridProps) {
  const copy = defaultCopy[locale];
  const rootClassName = [styles.section, className].filter(Boolean).join(' ');
  const ProjectHeading = headingLevel === 2 ? 'h2' : 'h3';

  return (
    <section
      className={rootClassName}
      aria-labelledby={showIntro ? 'projects-grid-heading' : undefined}
      aria-label={showIntro ? undefined : copy.catalogueLabel}
    >
      {showIntro ? (
        <header className={styles.header}>
          <div>
            <span className="eyebrow">{copy.eyebrow}</span>
            <h2 id="projects-grid-heading">{heading ? localized(heading, locale) : copy.heading}</h2>
          </div>
          <p className="muted">{intro ? localized(intro, locale) : copy.intro}</p>
        </header>
      ) : null}

      {items.length > 0 ? (
        <div className={styles.grid}>
          {items.map((project, index) => {
            const Icon = statusIcon[project.status];
            const statusLabel = localized(project.statusLabel, locale);
            const category = localized(project.category, locale);
            const description = localized(project.description, locale);
            const github = isValidProjectLink(project.links?.github) ? project.links.github : undefined;
            const live = isValidProjectLink(project.links?.live) ? project.links.live : undefined;

            return (
              <article
                className={`${styles.card} ${index === 0 ? styles.cardLead : ''}`}
                key={project.slug}
                aria-labelledby={`project-${project.slug}`}
              >
                <div className={styles.cardMeta}>
                  <span className={styles.category}>{category}</span>
                  <span className={`${styles.status} ${styles[`status${project.status}`]}`}>
                    <Icon size={13} strokeWidth={1.7} aria-hidden="true" />
                    {statusLabel}
                  </span>
                </div>
                <div className={styles.cardHeading}>
                  <span className={styles.index}>{String(index + 1).padStart(2, '0')}</span>
                  <ProjectHeading id={`project-${project.slug}`}>{project.name}</ProjectHeading>
                </div>
                <p className={styles.description}>{description}</p>
                <ProjectArtwork project={project} locale={locale} compact />
                <footer className={styles.cardFooter}>
                  <div
                    className={styles.stack}
                    aria-label={locale === 'ru' ? 'Технологический стек' : 'Technology stack'}
                  >
                    {project.stack.slice(0, 4).map((technology) => (
                      <span key={technology}>{technology}</span>
                    ))}
                    {project.stack.length > 4 ? <span>+{project.stack.length - 4}</span> : null}
                  </div>
                  <div className={styles.cardActions}>
                    {github ? (
                      <ProjectExternalLink
                        href={github}
                        icon="github"
                        label={copy.github}
                        projectName={project.name}
                      />
                    ) : null}
                    {live ? (
                      <ProjectExternalLink
                        href={live}
                        icon="live"
                        label={copy.live}
                        projectName={project.name}
                      />
                    ) : null}
                    <Link
                      className={styles.detailLink}
                      href={localeHref(locale, `/projects/${project.slug}`)}
                      aria-label={`${copy.details}: ${project.name}`}
                    >
                      <span>{copy.details}</span>
                      <ArrowUpRight size={16} strokeWidth={1.6} aria-hidden="true" />
                    </Link>
                  </div>
                </footer>
              </article>
            );
          })}
        </div>
      ) : (
        <p className={styles.emptyState}>
          {locale === 'ru' ? 'Проекты появятся здесь.' : 'Projects will appear here.'}
        </p>
      )}
    </section>
  );
}
