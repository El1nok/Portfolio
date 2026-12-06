import { PrivacyPage } from '@/components/pages/privacy-page';
import { pages } from '@/i18n/content';
import { makeMetadata } from '@/lib/seo';

export const metadata = makeMetadata(
  'ru',
  '/privacy',
  pages.privacy.ru.title,
  pages.privacy.ru.description,
);

export default function Page() {
  return <PrivacyPage locale="ru" />;
}
