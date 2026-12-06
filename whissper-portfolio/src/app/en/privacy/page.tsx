import { PrivacyPage } from '@/components/pages/privacy-page';
import { pages } from '@/i18n/content';
import { makeMetadata } from '@/lib/seo';

export const metadata = makeMetadata(
  'en',
  '/privacy',
  pages.privacy.en.title,
  pages.privacy.en.description,
);

export default function Page() {
  return <PrivacyPage locale="en" />;
}
