export function fromDatabase(row) {
  return {
    id: row.id,
    title: row.title,
    desc: row.description || '',
    stack: row.stack || [],
    live: row.live_url || null,
    github: row.github_url || null,
    banner: row.banner_url || null,
    color: row.color || 'from-amber-500/20 to-yellow-500/20',
    category: row.category || 'Web App',
    featured: Boolean(row.featured),
    top: Boolean(row.top_project),
    published: row.published !== false,
    sortOrder: row.sort_order || 0,
    caseStudy: row.case_study || {},
  };
}
