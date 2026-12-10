import ProjectManager from './project-manager.jsx';
import { getProjects } from '../../../lib/projects.js';

export const dynamic = 'force-dynamic';

export default async function DashboardProjectsPage() {
  const projects = await getProjects({ includeUnpublished: true });
  return <ProjectManager initialProjects={projects} />;
}
