export const locales = ['ru', 'en'] as const;
export type Locale = (typeof locales)[number];
export type Localized<T = string> = Record<Locale, T>;

export const defaultLocale: Locale = 'ru';

export const navigation = [
  { path: '/', label: { ru: 'Главная', en: 'Home' } },
  { path: '/projects', label: { ru: 'Проекты', en: 'Projects' } },
  { path: '/services', label: { ru: 'Услуги', en: 'Services' } },
  { path: '/about', label: { ru: 'Обо мне', en: 'About' } },
  { path: '/contact', label: { ru: 'Контакты', en: 'Contact' } },
] as const;

export function basePath(path: string) {
  return path.replace(/^\/en(?=\/|$)/, '') || '/';
}

export function localeHref(locale: Locale, path: string) {
  const end = path.search(/[?#]/);
  const pathname = end === -1 ? path : path.slice(0, end);
  const rest = end === -1 ? '' : path.slice(end);
  const unprefixed = basePath(pathname);
  return `${locale === defaultLocale ? unprefixed : `/en${unprefixed === '/' ? '' : unprefixed}`}${rest}`;
}

export function isCurrentPage(pathname: string, page: string) {
  const path = basePath(pathname);
  return path === page || (page !== '/' && path.startsWith(`${page}/`));
}

export type SearchValues = Record<string, string | string[] | undefined>;
