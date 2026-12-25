import type { GetStaticPaths, GetStaticProps } from 'next';

import WorkDetail from 'components/site/WorkDetail';
import SiteLayout from 'components/site/SiteLayout';
import { WORK_PROJECTS, getProject } from 'constants/work';

interface Props {
  slug: string;
}

export const getStaticPaths: GetStaticPaths = () => ({
  paths: WORK_PROJECTS.map((project) => ({ params: { slug: project.slug } })),
  fallback: false,
});

export const getStaticProps: GetStaticProps<Props> = ({ params }) => {
  const slug = typeof params?.slug === 'string' ? params.slug : '';
  return getProject(slug) ? { props: { slug } } : { notFound: true };
};

function WorkPage({ slug }: Props) {
  const project = getProject(slug);
  if (!project) return null;

  return (
    <SiteLayout
      title={`${project.name} · Ariella Vu`}
      description={project.intro}
      path={`/work/${project.slug}`}
      sectionBase="/"
      activeSection="work"
    >
      <WorkDetail key={project.slug} project={project} />
    </SiteLayout>
  );
}

export default WorkPage;
