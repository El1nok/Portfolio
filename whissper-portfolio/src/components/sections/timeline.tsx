'use client';

import { ArrowDownRight } from 'lucide-react';
import { useState } from 'react';
import { steps } from '@/i18n/content';
import type { Locale } from '@/i18n/routes';
import styles from './timeline.module.css';

export function Timeline({ locale }: { locale: Locale }) {
  const [active, setActive] = useState(0);
  return (
    <div className={styles.timeline}>
      <ol className={styles.steps}>
        {steps.map(({ title, text }, index) => (
          <li key={title.en}>
            <button
              type="button"
              className={styles.step}
              aria-expanded={index === active}
              aria-controls={`phase-${index}`}
              onClick={() => setActive(index)}
            >
              <span className={styles.marker}>{String(index + 1).padStart(2, '0')}</span>
              <span>{title[locale]}</span>
            </button>
            <p className={styles.mobileCopy} id={`phase-${index}`} hidden={index !== active}>
              {text[locale]}
            </p>
          </li>
        ))}
      </ol>
      <div key={active} className={styles.desktopCopy} aria-hidden="true">
        <p>
          <ArrowDownRight size={16} /> {locale === 'ru' ? 'ЭТАП' : 'PHASE'} / 0{active + 1}
        </p>
        <div>
          <h3>{steps[active].title[locale]}</h3>
          <p>{steps[active].text[locale]}</p>
        </div>
      </div>
    </div>
  );
}
