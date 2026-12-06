import { ContactPage } from '@/components/pages/contact-page';
import { pages } from '@/i18n/content';
import type { SearchValues } from '@/i18n/routes';
import { makeMetadata } from '@/lib/seo';

export const metadata = makeMetadata(
  'en',
  '/contact',
  pages.contact.en.title,
  pages.contact.en.description,
);

export default async function Page({ searchParams }: { searchParams: Promise<SearchValues> }) {
  return <ContactPage locale="en" params={await searchParams} />;
}
