import Image from 'next/image';

import type { Locale } from '@/i18n/routes';
import type { Project } from '@/data/projects';

import { ProjectMockup } from './project-mockups';
import styles from './project-artwork.module.css';

interface ProjectArtworkProps {
  project: Project;
  locale: Locale;
  compact?: boolean;
  className?: string;
}

function localized(value: { ru: string; en: string }, locale: Locale): string {
  return value[locale] ?? value.en;
}

function isLocalSource(src: string): boolean {
  return src.startsWith('/') && !src.startsWith('//');
}

function GenericPreview({ project }: { project: Project }) {
  return (
    <div className={styles.genericPreview} aria-hidden="true">
      <div className={styles.genericGrid} />
      <div className={styles.genericWindow}>
        <div className={styles.genericWindowBar}>
          <span />
          <span />
          <span />
          <b>{project.name.toUpperCase()}</b>
        </div>
        <div className={styles.genericWindowBody}>
          <span className={styles.genericLineShort} />
          <span className={styles.genericLineLong} />
          <div className={styles.genericGraph}>
            <i />
            <i />
            <i />
            <i />
            <i />
            <i />
          </div>
          <div className={styles.genericCards}>
            <span />
            <span />
            <span />
          </div>
        </div>
      </div>
      <span className={styles.genericMark}>WH / 00</span>
    </div>
  );
}

export function ProjectArtwork({ project, locale, compact = false, className }: ProjectArtworkProps) {
  const screenshot = project.screenshots?.find((item) => isLocalSource(item.src));
  const alt = screenshot ? localized(screenshot.alt, locale) : `${project.name} preview`;
  const classes = [styles.artwork, compact ? styles.compact : '', className ?? '']
    .filter(Boolean)
    .join(' ');

  return (
    <figure className={classes}>
      {screenshot ? (
        <Image
          className={styles.realScreenshot}
          src={screenshot.src}
          alt={alt}
          fill
          sizes={compact ? '(max-width: 760px) 100vw, 44vw' : '(max-width: 760px) 100vw, 62vw'}
        />
      ) : project.mockup ? (
        <ProjectMockup kind={project.mockup} compact={compact} />
      ) : (
        <GenericPreview project={project} />
      )}
      {screenshot?.caption ? <figcaption>{localized(screenshot.caption, locale)}</figcaption> : null}
    </figure>
  );
}
