'use client';

import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';
import { Suspense, useSyncExternalStore } from 'react';
import { common } from '@/i18n/content';
import { localeHref, locales, type Locale } from '@/i18n/routes';
import styles from './layout.module.css';

function listenToHash(listener: () => void) {
  window.addEventListener('hashchange', listener);
  return () => window.removeEventListener('hashchange', listener);
}
const getHash = () => window.location.hash;
const noHash = () => '';

function SwitchLinks({ locale, path }: { locale: Locale; path: string }) {
  return (
    <div className={styles.languages} role="group" aria-label={common[locale].language}>
      {locales.map((target) => (
        <Link
          key={target}
          className={styles.language}
          href={localeHref(target, path)}
          hrefLang={target}
          lang={target}
          aria-label={target === 'ru' ? 'Русский' : 'English'}
          aria-current={target === locale ? 'true' : undefined}
          scroll={false}
        >
          {target.toUpperCase()}
        </Link>
      ))}
    </div>
  );
}

function SwitchWithQuery({ locale, pathname }: { locale: Locale; pathname: string }) {
  const query = useSearchParams().toString();
  const hash = useSyncExternalStore(listenToHash, getHash, noHash);
  return <SwitchLinks locale={locale} path={`${pathname}${query ? `?${query}` : ''}${hash}`} />;
}

export function LanguageSwitch({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  return (
    <Suspense fallback={<SwitchLinks locale={locale} path={pathname} />}>
      <SwitchWithQuery locale={locale} pathname={pathname} />
    </Suspense>
  );
}
