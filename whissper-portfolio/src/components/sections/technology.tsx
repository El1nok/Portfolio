import { Brackets, CircuitBoard, Database, Layers3, Server } from 'lucide-react';
import { site, type TechnologyLevel } from '@/config/site';
import type { Locale, Localized } from '@/i18n/routes';
import styles from './technology.module.css';

const levels = {
  used: { ru: 'Использую в проектах', en: 'Used in projects' },
  learning: { ru: 'Изучаю', en: 'Learning' },
  planned: { ru: 'Планирую применять', en: 'Plan to use' },
} satisfies Record<TechnologyLevel, Localized>;
const icons = [Server, Brackets, Database, CircuitBoard, Layers3];

export function Technology({ locale }: { locale: Locale }) {
  return (
    <div>
      <ul className={styles.grid}>
        {site.technologies.map(({ name, items }, index) => {
          const Icon = icons[index % icons.length];
          return (
            <li className={styles.card} key={name.en}>
              <div className={styles.cardHead}>
                <Icon size={18} aria-hidden="true" />
                <h3>{name[locale]}</h3>
                <span className="eyebrow" aria-hidden="true">
                  T.{String(index + 1).padStart(2, '0')}
                </span>
              </div>
              <ul className={styles.chips}>
                {items.map(({ name: label, level }) => (
                  <li key={label} data-level={level}>
                    <i aria-hidden="true" />
                    {label}
                    <span className="sr-only"> — {levels[level][locale]}</span>
                  </li>
                ))}
              </ul>
            </li>
          );
        })}
      </ul>
      <ul
        className={styles.legend}
        aria-label={locale === 'ru' ? 'Уровни владения' : 'Familiarity levels'}
      >
        {(Object.keys(levels) as TechnologyLevel[]).map((level) => (
          <li key={level} data-level={level}>
            <i aria-hidden="true" /> {levels[level][locale]}
          </li>
        ))}
      </ul>
    </div>
  );
}
