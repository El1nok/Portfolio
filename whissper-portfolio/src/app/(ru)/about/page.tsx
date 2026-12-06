import { AboutPage } from '@/components/pages/about-page';
import { pages } from '@/i18n/content';
import { makeMetadata } from '@/lib/seo';

export const metadata = makeMetadata('ru', '/about', pages.about.ru.title, pages.about.ru.description);

export default function Page() {
  return <AboutPage locale="ru" />;
}
