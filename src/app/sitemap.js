import { getProjects } from '../lib/projects.js';

const siteUrl = 'https://afanyu.netlify.app';

export const dynamic = 'force-dynamic';

export default async function sitemap() {
  const projects = await getProjects();
  const pages = [
    { path: '', changeFrequency: 'monthly', priority: 1 },
    { path: '/about', changeFrequency: 'yearly', priority: 0.8 },
    ...projects.map(({ id }) => ({ path: `/projects/${id}`, changeFrequency: 'yearly', priority: 0.8 })),
  ];

  return pages.map(({ path, changeFrequency, priority }) => ({
    url: `${siteUrl}${path}`,
    lastModified: new Date(),
    changeFrequency,
    priority,
  }));
}
