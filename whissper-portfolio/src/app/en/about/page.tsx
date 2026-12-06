import { AboutPage } from '@/components/pages/about-page';
import { pages } from '@/i18n/content';
import { makeMetadata } from '@/lib/seo';

export const metadata = makeMetadata('en', '/about', pages.about.en.title, pages.about.en.description);

export default function Page() {
  return <AboutPage locale="en" />;
}
