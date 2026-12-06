import { ProjectsPage } from '@/components/pages/projects-page';
import { pages } from '@/i18n/content';
import { makeMetadata } from '@/lib/seo';

export const metadata = makeMetadata(
  'en',
  '/projects',
  pages.projects.en.title,
  pages.projects.en.description,
);

export default function Page() {
  return <ProjectsPage locale="en" />;
}
