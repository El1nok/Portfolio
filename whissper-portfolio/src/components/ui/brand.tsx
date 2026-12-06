import Link from 'next/link';
import { site } from '@/config/site';
import { localeHref, type Locale } from '@/i18n/routes';
import styles from './brand.module.css';

export function Monogram({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 32 32" aria-hidden="true" fill="none">
      <rect x=".5" y=".5" width="31" height="31" rx="6" fill="#c6f47b" stroke="#c6f47b" />
      <path
        d="M6.5 10.5 10.2 22h3.1l2.7-7.7L18.7 22h3.1l3.7-11.5h-3.1l-2.2 7.6-2.6-7.6h-3.2l-2.6 7.6-2.2-7.6z"
        fill="#10140d"
      />
    </svg>
  );
}

export function Brand({ locale }: { locale: Locale }) {
  return (
    <Link href={localeHref(locale, '/')} className={styles.brand}>
      <Monogram className={styles.mark} />
      <span>
        {site.alias}
        <span className={styles.dot}>.</span>
      </span>
    </Link>
  );
}
