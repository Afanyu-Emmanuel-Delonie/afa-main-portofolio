import { HomeSite } from './Site.jsx';
import { getProjects } from '../lib/projects.js';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const projects = await getProjects();
  return <HomeSite projects={projects} />;
}
