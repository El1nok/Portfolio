import { ProjectsPage } from '@/components/pages/projects-page';
import { pages } from '@/i18n/content';
import { makeMetadata } from '@/lib/seo';

export const metadata = makeMetadata(
  'ru',
  '/projects',
  pages.projects.ru.title,
  pages.projects.ru.description,
);

export default function Page() {
  return <ProjectsPage locale="ru" />;
}
