import { ArrowUpRight, Bot, Braces, CodeXml, Link2, Settings2, Workflow } from 'lucide-react';
import Link from 'next/link';
import { site, type ServiceId } from '@/config/site';
import { localeHref, type Locale } from '@/i18n/routes';
import { formatNumber } from '@/lib/estimate';
import styles from './services.module.css';

const icons = {
  telegram: Bot,
  web: CodeXml,
  automation: Workflow,
  ai: Braces,
  api: Link2,
  support: Settings2,
} satisfies Record<ServiceId, typeof Bot>;

export function ServicesGrid({ locale, compact = false }: { locale: Locale; compact?: boolean }) {
  const ru = locale === 'ru';
  const services = compact ? site.services.slice(0, 3) : site.services;
  return (
    <>
      <ul className={styles.grid}>
        {services.map((service, index) => {
          const Icon = icons[service.id];
          return (
            <li className={styles.card} key={service.id}>
              <div className={styles.cardTop}>
                <div className={styles.icon}>
                  <Icon size={20} aria-hidden="true" />
                </div>
                <span className="eyebrow" aria-hidden="true">
                  /{String(index + 1).padStart(2, '0')}
                </span>
              </div>
              <h3>{service.title[locale]}</h3>
              <p>{service.description[locale]}</p>
              {!compact && (
                <ul className={styles.features}>
                  {service.features[locale].map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
              )}
              <div className={styles.cardBottom}>
                <span>
                  {ru ? 'от' : 'from'} {formatNumber(service.price, locale)} ₽
                  {'recurring' in service && service.recurring ? (ru ? ' / мес.' : ' / mo.') : ''}
                </span>
                <Link
                  className={styles.cardLink}
                  href={localeHref(locale, compact ? '/services' : `/contact?type=${service.id}`)}
                  aria-label={
                    compact
                      ? `${ru ? 'Об услуге' : 'About'}: ${service.title[locale]}`
                      : `${ru ? 'Обсудить' : 'Discuss'}: ${service.title[locale]}`
                  }
                >
                  <ArrowUpRight size={19} aria-hidden="true" />
                </Link>
              </div>
            </li>
          );
        })}
      </ul>
      <p className={styles.note}>
        {ru
          ? 'Цены ориентировочные. Стоимость уточняется после обсуждения задачи. Хостинг, лицензии и платные API оплачиваются отдельно.'
          : 'Prices are indicative and depend on the scope. Hosting, licenses, and paid APIs are billed separately.'}
      </p>
    </>
  );
}
