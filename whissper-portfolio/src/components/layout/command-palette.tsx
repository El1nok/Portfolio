'use client';

import { ArrowUpRight, Command, Search, X } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { common } from '@/i18n/content';
import { localeHref, navigation, type Locale } from '@/i18n/routes';
import styles from './layout.module.css';

export type Shortcut = { path: string; label: string };

export function CommandPalette({ locale, projects }: { locale: Locale; projects: Shortcut[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const [query, setQuery] = useState('');
  const ru = locale === 'ru';
  const search = common[locale].search;
  const shortcuts = [
    ...navigation.map(({ path, label }) => ({ path, label: label[locale] })),
    { path: '/services#estimate', label: ru ? 'Калькулятор стоимости' : 'Cost calculator' },
    ...projects,
    { path: '/privacy', label: common[locale].privacy },
  ].filter(({ label }) =>
    label.toLocaleLowerCase(locale).includes(query.trim().toLocaleLowerCase(locale)),
  );

  useEffect(() => {
    function shortcut(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        const node = dialog.current;
        if (node?.open) node.close();
        else node?.showModal();
      }
    }
    window.addEventListener('keydown', shortcut);
    return () => window.removeEventListener('keydown', shortcut);
  }, []);

  return (
    <>
      <button
        type="button"
        className={styles.iconButton}
        onClick={() => dialog.current?.showModal()}
        aria-label={search}
        aria-keyshortcuts="Control+k Meta+k"
        title={`${search} (⌘/Ctrl + K)`}
      >
        <Command size={17} aria-hidden="true" />
      </button>
      <dialog
        ref={dialog}
        className={styles.palette}
        aria-label={search}
        onClose={() => setQuery('')}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        onKeyDown={(event) => {
          if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
          const links = Array.from(list.current?.querySelectorAll('a') ?? []);
          if (!links.length) return;
          event.preventDefault();
          const current = links.findIndex((link) => link === document.activeElement);
          const next =
            event.key === 'ArrowDown' ? current + 1 : current <= 0 ? links.length - 1 : current - 1;
          links[next % links.length]?.focus();
        }}
      >
        <div className={styles.paletteBar}>
          <Search size={18} aria-hidden="true" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            aria-label={search}
            placeholder={ru ? 'Найти страницу…' : 'Find a page…'}
            type="search"
          />
          <button
            type="button"
            className={styles.iconButton}
            aria-label={common[locale].close}
            onClick={() => dialog.current?.close()}
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>
        <ul ref={list} className={styles.paletteList} aria-label={ru ? 'Страницы' : 'Pages'}>
          {shortcuts.map(({ path, label }) => (
            <li key={path}>
              <Link href={localeHref(locale, path)} onClick={() => dialog.current?.close()}>
                {label}
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </li>
          ))}
          {!shortcuts.length && (
            <li className="muted">{ru ? 'Страниц не найдено.' : 'No matching pages.'}</li>
          )}
        </ul>
        <div className={styles.paletteNote}>
          <kbd>↑ ↓</kbd> {ru ? 'выбор' : 'navigate'} <kbd>ESC</kbd> {ru ? 'закрыть' : 'close'}
        </div>
      </dialog>
    </>
  );
}
