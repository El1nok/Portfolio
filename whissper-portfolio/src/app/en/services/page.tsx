import { ServicesPage } from '@/components/pages/services-page';
import { pages } from '@/i18n/content';
import { makeMetadata } from '@/lib/seo';

export const metadata = makeMetadata(
  'en',
  '/services',
  pages.services.en.title,
  pages.services.en.description,
);

export default function Page() {
  return <ServicesPage locale="en" />;
}
