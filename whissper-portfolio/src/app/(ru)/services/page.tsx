import { ServicesPage } from '@/components/pages/services-page';
import { pages } from '@/i18n/content';
import { makeMetadata } from '@/lib/seo';

export const metadata = makeMetadata(
  'ru',
  '/services',
  pages.services.ru.title,
  pages.services.ru.description,
);

export default function Page() {
  return <ServicesPage locale="ru" />;
}
