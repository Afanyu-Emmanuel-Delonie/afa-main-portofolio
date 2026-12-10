import { notFound } from 'next/navigation';
import { ProjectSite } from '../../Site.jsx';
import { getProjects } from '../../../lib/projects.js';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }) {
  const { id } = await params;
  const projects = await getProjects();
  const project = projects.find((item) => item.id === id);
  if (!project) return { title: 'Project Not Found | Afanyu Emmanuel', robots: { index: false } };
  return {
    title: `${project.title} | Afanyu Emmanuel`,
    description: `${project.caseStudy.overview} Built with ${project.stack.slice(0, 4).join(', ')}.`,
    alternates: { canonical: `/projects/${id}` },
    openGraph: { type: 'article', images: [project.banner || '/og-image.png'] },
  };
}

export default async function ProjectPage({ params }) {
  const { id } = await params;
  const projects = await getProjects();
  const project = projects.find((item) => item.id === id);
  if (!project) notFound();
  return <ProjectSite id={id} project={project} projects={projects} />;
}
