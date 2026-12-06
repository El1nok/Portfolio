import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { Availability } from '@/components/ui/availability';
import { localeHref, type Locale } from '@/i18n/routes';
import styles from './contact-banner.module.css';

export function ContactBanner({ locale }: { locale: Locale }) {
  const ru = locale === 'ru';
  return (
    <section className="shell page-bottom" aria-labelledby="next-step-title">
      <div className={styles.banner}>
        <svg className={styles.rings} viewBox="0 0 400 400" fill="none" aria-hidden="true">
          {Array.from({ length: 10 }, (_, index) => (
            <rect
              key={index}
              x={52 + index * 10}
              y={52 + index * 10}
              width={296 - index * 20}
              height={296 - index * 20}
              rx={14}
              transform={`rotate(${12 + index * 4} 200 200)`}
            />
          ))}
        </svg>
        <div>
          <Availability locale={locale} />
          <h2 className="section-title" id="next-step-title">
            {ru ? 'Есть задача? Обсудим.' : 'Have a project in mind?'}
          </h2>
          <p>
            {ru
              ? 'Расскажите, что хотите сделать. Вместе определим, с чего начать.'
              : 'Tell me what you want to build. We’ll find the right place to start.'}
          </p>
        </div>
        <Link href={localeHref(locale, '/contact')} className="button button--primary">
          {ru ? 'Обсудить проект' : 'Discuss a project'} <ArrowUpRight aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
