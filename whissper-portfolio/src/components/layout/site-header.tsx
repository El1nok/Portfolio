'use client';

import { ArrowUpRight, Menu, X } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useRef, useState, type ReactNode } from 'react';
import { common } from '@/i18n/content';
import { basePath, isCurrentPage, localeHref, navigation, type Locale } from '@/i18n/routes';
import { CommandPalette, type Shortcut } from './command-palette';
import { LanguageSwitch } from './language-switch';
import styles from './layout.module.css';

export function SiteHeader({
  locale,
  brand,
  projects,
}: {
  locale: Locale;
  brand: ReactNode;
  projects: Shortcut[];
}) {
  const pathname = usePathname();
  const [menuPath, setMenuPath] = useState<string | null>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const open = menuPath === pathname;
  const content = common[locale];
  const links = navigation.map(({ path, label }) => (
    <Link
      key={path}
      href={localeHref(locale, path)}
      aria-current={basePath(pathname) === path ? 'page' : undefined}
      data-active={isCurrentPage(pathname, path)}
      onClick={() => setMenuPath(null)}
    >
      {label[locale]}
    </Link>
  ));

  return (
    <header
      className={styles.header}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && open) {
          setMenuPath(null);
          toggle.current?.focus();
        }
      }}
    >
      <div className={`shell ${styles.headerInner}`}>
        {brand}
        <nav className={styles.desktopNav} aria-label={content.navigation}>
          {links}
        </nav>
        <div className={styles.headerTools}>
          <CommandPalette locale={locale} projects={projects} />
          <LanguageSwitch locale={locale} />
          <Link
            className={`button button--primary ${styles.headerCta}`}
            href={localeHref(locale, '/contact')}
          >
            {content.discuss} <ArrowUpRight aria-hidden="true" />
          </Link>
          <button
            type="button"
            ref={toggle}
            className={`${styles.iconButton} ${styles.mobileToggle}`}
            aria-label={open ? content.close : content.menu}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setMenuPath(open ? null : pathname)}
          >
            {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>
      <nav
        className={`shell ${styles.mobileNav}`}
        id="mobile-menu"
        hidden={!open}
        aria-label={content.navigation}
      >
        {links}
        <Link
          className="button button--primary"
          href={localeHref(locale, '/contact')}
          onClick={() => setMenuPath(null)}
        >
          {content.discuss} <ArrowUpRight aria-hidden="true" />
        </Link>
      </nav>
    </header>
  );
}
