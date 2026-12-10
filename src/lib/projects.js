import { projects as starterProjects } from '../data/projects.js';
import { createClient, isSupabaseConfigured } from './supabase/server.js';
import { fromDatabase } from './project-model.js';

export async function getProjects({ includeUnpublished = false } = {}) {
  if (!isSupabaseConfigured) return starterProjects;

  try {
    const supabase = await createClient();
    let query = supabase.from('projects').select('*').order('sort_order').order('title');
    if (!includeUnpublished) query = query.eq('published', true);
    const { data, error } = await query;
    if (error) return starterProjects;
    return (data || []).map(fromDatabase);
  } catch {
    return starterProjects;
  }
}
