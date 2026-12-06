import { ContactPage } from '@/components/pages/contact-page';
import { pages } from '@/i18n/content';
import type { SearchValues } from '@/i18n/routes';
import { makeMetadata } from '@/lib/seo';

export const metadata = makeMetadata(
  'ru',
  '/contact',
  pages.contact.ru.title,
  pages.contact.ru.description,
);

export default async function Page({ searchParams }: { searchParams: Promise<SearchValues> }) {
  return <ContactPage locale="ru" params={await searchParams} />;
}
