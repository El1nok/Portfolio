import {
  ProjectRoute,
  projectMetadata,
  projectParams,
  type ProjectRouteProps,
} from '@/components/pages/project-route';

export const generateStaticParams = projectParams;

export function generateMetadata(props: ProjectRouteProps) {
  return projectMetadata('en', props);
}

export default function Page(props: ProjectRouteProps) {
  return <ProjectRoute locale="en" {...props} />;
}
