import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { localeHref, type Locale } from '@/i18n/routes';
import styles from './pages.module.css';

export function MissingPage({ locale }: { locale: Locale }) {
  const ru = locale === 'ru';
  return (
    <div className={`shell ${styles.errorPage}`}>
      <p className={styles.errorCode} aria-hidden="true">
        404
      </p>
      <div>
        <p className="eyebrow eyebrow--signal">404 / {ru ? 'Сигнал потерян' : 'Signal lost'}</p>
        <h1 className="display">{ru ? 'Страница не найдена.' : 'Page not found.'}</h1>
        <p className={`lead ${styles.errorNote}`}>
          {ru
            ? 'Возможно, адрес изменился. Вернитесь на главную или посмотрите проекты.'
            : 'The address may have changed. Go back home or explore the projects.'}
        </p>
        <div className="button-row">
          <Link className="button button--primary" href={localeHref(locale, '/')}>
            <ArrowLeft aria-hidden="true" />
            {ru ? 'На главную' : 'Back home'}
          </Link>
          <Link className="button button--secondary" href={localeHref(locale, '/projects')}>
            {ru ? 'Проекты' : 'Projects'}
            <ArrowUpRight aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
