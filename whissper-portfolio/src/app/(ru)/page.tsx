import { HomePage } from '@/components/pages/home-page';
import { pages } from '@/i18n/content';
import { makeMetadata, personSchema } from '@/lib/seo';

export const metadata = makeMetadata('ru', '/', pages.home.ru.title, pages.home.ru.description);

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: personSchema('ru') }} />
      <HomePage locale="ru" />
    </>
  );
}
