import { notFound } from 'next/navigation';
import { ProjectDetail } from '@/components/projects/project-detail';
import { getProject, projects } from '@/data/projects';
import type { Locale } from '@/i18n/routes';
import { makeMetadata } from '@/lib/seo';

export type ProjectRouteProps = { params: Promise<{ slug: string }> };

export function projectParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function projectMetadata(locale: Locale, { params }: ProjectRouteProps) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  return makeMetadata(locale, `/projects/${project.slug}`, project.name, project.description[locale]);
}

export async function ProjectRoute({ params, locale }: ProjectRouteProps & { locale: Locale }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  return (
    <div className="page-enter">
      <ProjectDetail locale={locale} project={project} />
    </div>
  );
}
