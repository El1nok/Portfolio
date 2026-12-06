import { HomePage } from '@/components/pages/home-page';
import { pages } from '@/i18n/content';
import { makeMetadata, personSchema } from '@/lib/seo';

export const metadata = makeMetadata('en', '/', pages.home.en.title, pages.home.en.description);

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: personSchema('en') }} />
      <HomePage locale="en" />
    </>
  );
}
