import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { Availability } from '@/components/ui/availability';
import { Brand } from '@/components/ui/brand';
import { publicContacts, site } from '@/config/site';
import { common } from '@/i18n/content';
import { localeHref, navigation, type Locale } from '@/i18n/routes';
import { LanguageSwitch } from './language-switch';
import styles from './layout.module.css';

export function SiteFooter({ locale }: { locale: Locale }) {
  const ru = locale === 'ru';
  const contacts = publicContacts();
  const external = [
    ...contacts.map(({ label, href }) => ({ label, href })),
    ...site.links
      .filter(({ url }) => url.startsWith('https://'))
      .map(({ label, url }) => ({ label: label[locale], href: url })),
  ];
  return (
    <footer className={styles.footer}>
      <div className={`shell ${styles.footerGrid}`}>
        <div>
          <Brand locale={locale} />
          <p className={styles.footerDescription}>{site.tagline[locale]}</p>
        </div>
        <nav aria-label={ru ? 'Навигация в подвале' : 'Footer navigation'} className={styles.footerNav}>
          <p className="eyebrow">{ru ? 'Оглавление' : 'Index'}</p>
          <ul>
            {navigation.map(({ path, label }) => (
              <li key={path}>
                <Link href={localeHref(locale, path)}>{label[locale]}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className={styles.footerContact}>
          <p className="eyebrow">{ru ? 'На связи' : 'Get in touch'}</p>
          {external.length > 0 && (
            <ul>
              {external.map(({ label, href }) => (
                <li key={href}>
                  <a href={href}>
                    {label}
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          )}
          <Availability locale={locale} compact />
        </div>
      </div>
      <div className={`shell ${styles.footerBottom}`}>
        <p>
          © {new Date().getUTCFullYear()} {site.alias}
        </p>
        <Link href={localeHref(locale, '/privacy')}>{common[locale].privacy}</Link>
        <LanguageSwitch locale={locale} />
      </div>
    </footer>
  );
}
