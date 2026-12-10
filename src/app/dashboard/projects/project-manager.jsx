'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowDown, ArrowUp, ExternalLink, ImagePlus, LogOut, Plus, Save, Trash2 } from 'lucide-react';
import { projects as starterProjects } from '../../../data/projects.js';
import { createClient, isSupabaseConfigured } from '../../../lib/supabase/client.js';
import { fromDatabase } from '../../../lib/project-model.js';

const emptyForm = () => ({
  id: '', title: '', desc: '', category: 'Web App', stack: '', live: '', github: '', banner: '', color: 'from-amber-500/20 to-yellow-500/20', featured: false, top: false, published: true, caseStudy: { overview: '', problem: '', solution: '', outcome: '', images: [], tools: [], sections: [] },
});

function formFromProject(project) {
  return {
    ...emptyForm(),
    ...project,
    stack: (project.stack || []).join(', '),
    caseStudy: { ...emptyForm().caseStudy, ...(project.caseStudy || {}) },
  };
}

function databaseRecord(form, sortOrder) {
  return {
    id: form.id.trim().toLowerCase(),
    title: form.title.trim(),
    description: form.desc.trim(),
    stack: form.stack.split(',').map((value) => value.trim()).filter(Boolean),
    live_url: form.live.trim() || null,
    github_url: form.github.trim() || null,
    banner_url: form.banner.trim() || null,
    color: form.color.trim() || 'from-amber-500/20 to-yellow-500/20',
    category: form.category.trim() || 'Web App',
    featured: form.featured,
    top_project: form.top,
    published: form.published,
    sort_order: sortOrder,
    case_study: {
      ...form.caseStudy,
      overview: form.caseStudy.overview.trim(),
      problem: form.caseStudy.problem.trim(),
      solution: form.caseStudy.solution.trim(),
      outcome: form.caseStudy.outcome.trim(),
      images: form.caseStudy.images || [],
      tools: form.caseStudy.tools || [],
    },
    updated_at: new Date().toISOString(),
  };
}

const inputClass = 'mt-2 h-11 w-full rounded-xl border border-white/10 bg-[#111113] px-3.5 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-[#F59E0B]/60 focus:ring-4 focus:ring-[#F59E0B]/[0.08]';
const areaClass = 'mt-2 w-full rounded-xl border border-white/10 bg-[#111113] px-3.5 py-3 text-sm leading-6 text-white outline-none transition placeholder:text-zinc-600 focus:border-[#F59E0B]/60 focus:ring-4 focus:ring-[#F59E0B]/[0.08]';

export default function ProjectManager({ initialProjects }) {
  const router = useRouter();
  const [items, setItems] = useState(initialProjects);
  const [form, setForm] = useState(() => initialProjects[0] ? formFromProject(initialProjects[0]) : emptyForm());
  const [selectedId, setSelectedId] = useState(initialProjects[0]?.id || '');
  const [status, setStatus] = useState('');
  const [busy, setBusy] = useState(false);
  const [loading, setLoading] = useState(true);

  const selected = useMemo(() => items.find((project) => project.id === selectedId), [items, selectedId]);

  useEffect(() => {
    let active = true;
    async function load() {
      if (!isSupabaseConfigured) {
        setLoading(false);
        return;
      }
      const { data, error } = await createClient().from('projects').select('*').order('sort_order').order('title');
      if (!active) return;
      if (error) {
        setStatus(`Could not load saved projects: ${error.message}`);
      } else {
        const loaded = (data || []).map(fromDatabase);
        setItems(loaded);
        if (loaded.length) {
          setSelectedId(loaded[0].id);
          setForm(formFromProject(loaded[0]));
        } else {
          setSelectedId('');
          setForm(emptyForm());
        }
      }
      setLoading(false);
    }
    load();
    return () => { active = false; };
  }, []);

  function updateField(name, value) {
    setForm((current) => ({ ...current, [name]: value }));
  }

  function updateCaseStudy(name, value) {
    setForm((current) => ({ ...current, caseStudy: { ...current.caseStudy, [name]: value } }));
  }

  function chooseProject(project) {
    setSelectedId(project.id);
    setForm(formFromProject(project));
    setStatus('');
  }

  function startNewProject() {
    setSelectedId('');
    setForm(emptyForm());
    setStatus('');
  }

  async function uploadImage(file, gallery = false) {
    if (!file) return;
    if (file.size > 10 * 1024 * 1024) {
      setStatus('Images must be 10 MB or smaller.');
      return;
    }
    setBusy(true);
    setStatus('Uploading image…');
    try {
      const supabase = createClient();
      const extension = file.name.split('.').pop()?.toLowerCase() || 'png';
      const path = `${crypto.randomUUID()}.${extension}`;
      const { error } = await supabase.storage.from('project-images').upload(path, file, { contentType: file.type, upsert: false });
      if (error) throw error;
      const { data } = supabase.storage.from('project-images').getPublicUrl(path);
      if (gallery) setForm((current) => ({ ...current, caseStudy: { ...current.caseStudy, images: [...(current.caseStudy.images || []), data.publicUrl] } }));
      else updateField('banner', data.publicUrl);
      setStatus('Image uploaded. Save the project to keep the change.');
    } catch (error) {
      setStatus(error.message || 'Image upload failed.');
    } finally {
      setBusy(false);
    }
  }

  async function importStarterContent() {
    setBusy(true);
    setStatus('Importing the existing project content…');
    try {
      const records = starterProjects.map((project, index) => databaseRecord(formFromProject(project), index));
      const { error } = await createClient().from('projects').upsert(records);
      if (error) throw error;
      const { data, error: loadError } = await createClient().from('projects').select('*').order('sort_order').order('title');
      if (loadError) throw loadError;
      const loaded = (data || []).map(fromDatabase);
      setItems(loaded);
      if (loaded[0]) chooseProject(loaded[0]);
      setStatus('Existing projects are now available in the CMS.');
    } catch (error) {
      setStatus(error.message || 'Could not import project content.');
    } finally {
      setBusy(false);
    }
  }

  async function saveProject(event) {
    event.preventDefault();
    const slug = form.id.trim().toLowerCase();
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
      setStatus('Use a URL-safe project slug, such as my-project.');
      return;
    }
    if (!form.title.trim()) {
      setStatus('Add a project title before saving.');
      return;
    }
    if (items.some((project) => project.id === slug && project.id !== selectedId)) {
      setStatus('That URL slug is already used by another project.');
      return;
    }

    setBusy(true);
    setStatus('Saving project…');
    try {
      const existingIndex = items.findIndex((project) => project.id === selectedId);
      const sortOrder = existingIndex >= 0 ? existingIndex : items.length;
      const savedProject = { ...form, id: slug, stack: form.stack.split(',').map((value) => value.trim()).filter(Boolean), caseStudy: { ...form.caseStudy } };
      const nextItems = items.filter((project) => project.id !== selectedId && project.id !== slug);
      nextItems.splice(Math.min(sortOrder, nextItems.length), 0, savedProject);
      const rows = nextItems.map((project, index) => databaseRecord(formFromProject(project), index));
      const supabase = createClient();
      const { error } = await supabase.from('projects').upsert(rows);
      if (error) throw error;
      if (selectedId && selectedId !== slug) {
        const { error: renameError } = await supabase.from('projects').delete().eq('id', selectedId);
        if (renameError) throw renameError;
      }
      const saved = nextItems.find((project) => project.id === slug);
      setItems(nextItems);
      setSelectedId(saved.id);
      setForm(formFromProject(saved));
      setStatus('Project saved. Published changes are now live.');
      router.refresh();
    } catch (error) {
      setStatus(error.message || 'Could not save this project.');
    } finally {
      setBusy(false);
    }
  }

  async function deleteProject() {
    if (!selected || !window.confirm(`Delete this project? This cannot be undone.`)) return;
    setBusy(true);
    setStatus('Deleting project?');
    try {
      const supabase = createClient();
      const { error } = await supabase.from('projects').delete().eq('id', selected.id);
      if (error) throw error;
      const remaining = items.filter((project) => project.id !== selected.id);
      const { error: orderError } = await supabase.from('projects').upsert(remaining.map((project, index) => databaseRecord(formFromProject(project), index)));
      setItems(remaining);
      setSelectedId(remaining[0]?.id || '');
      setForm(remaining[0] ? formFromProject(remaining[0]) : emptyForm());
      setStatus(orderError ? `Project deleted, but ordering could not be updated: ${orderError.message}` : 'Project deleted.');
      router.refresh();
    } catch (error) {
      setStatus(error.message || 'Could not delete this project.');
    } finally {
      setBusy(false);
    }
  }

  async function signOut() {
    await createClient().auth.signOut();
    router.replace('/login');
    router.refresh();
  }

  function moveProject(direction) {
    const index = items.findIndex((project) => project.id === selectedId);
    const nextIndex = index + direction;
    if (index < 0 || nextIndex < 0 || nextIndex >= items.length) return;
    const reordered = [...items];
    [reordered[index], reordered[nextIndex]] = [reordered[nextIndex], reordered[index]];
    setItems(reordered);
    setStatus('Save the current project to keep this order.');
  }

  return (
    <main className="min-h-dvh bg-[#101012] text-white">
      <header className="border-b border-white/[0.08] bg-[#171719]">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-5 py-4 sm:px-8 lg:px-12">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F59E0B]">Content management</p>
            <h1 className="mt-1 font-heading text-xl font-semibold">Projects</h1>
          </div>
          <div className="flex items-center gap-2 sm:gap-3">
            <a href="/#projects" target="_blank" rel="noreferrer" className="hidden items-center gap-2 rounded-xl border border-white/10 px-3 py-2 text-xs text-zinc-400 transition hover:border-white/20 hover:text-white sm:inline-flex">
              View site <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <button type="button" onClick={signOut} className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-3 py-2 text-xs text-zinc-400 transition hover:border-white/20 hover:text-white">
              <LogOut className="h-3.5 w-3.5" /> Sign out
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-[1440px] gap-6 px-5 py-6 sm:px-8 lg:grid-cols-[300px_minmax(0,1fr)] lg:px-12 lg:py-10">
        <aside className="h-fit rounded-2xl border border-white/[0.08] bg-[#171719] p-4">
          <div className="mb-4 flex items-center justify-between px-1">
            <div>
              <h2 className="text-sm font-semibold">Your projects</h2>
              <p className="mt-1 text-xs text-zinc-600">{items.length} total</p>
            </div>
            <button type="button" onClick={startNewProject} aria-label="Add project" className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F59E0B] text-[#17120A] transition hover:bg-[#FBBF24]">
              <Plus className="h-4 w-4" />
            </button>
          </div>

          {loading ? <p className="px-1 py-8 text-sm text-zinc-500">Loading projects…</p> : (
            <div className="space-y-2">
              {items.map((project) => (
                <button key={project.id} type="button" onClick={() => chooseProject(project)} className={`w-full rounded-xl border p-3 text-left transition ${selectedId === project.id ? 'border-[#F59E0B]/40 bg-[#F59E0B]/[0.07]' : 'border-transparent bg-white/[0.025] hover:border-white/10 hover:bg-white/[0.04]'}`}>
                  <span className="block truncate text-sm font-medium text-zinc-200">{project.title}</span>
                  <span className="mt-1 block text-xs text-zinc-600">{project.category} · {project.published === false ? 'Draft' : 'Published'}</span>
                </button>
              ))}
              {!items.length && !isSupabaseConfigured && <p className="px-1 py-4 text-xs leading-5 text-zinc-500">Connect Supabase to start managing projects.</p>}
              {!items.length && isSupabaseConfigured && <div className="rounded-xl border border-dashed border-white/10 p-4"><p className="text-xs leading-5 text-zinc-500">The project table is empty. Import the current portfolio content to get started.</p><button type="button" disabled={busy} onClick={importStarterContent} className="mt-4 w-full rounded-lg bg-white/[0.07] px-3 py-2 text-xs font-medium text-zinc-200 hover:bg-white/10 disabled:opacity-50">Import current projects</button></div>}
            </div>
          )}
        </aside>

        <form onSubmit={saveProject} className="min-w-0 rounded-2xl border border-white/[0.08] bg-[#171719] p-5 sm:p-7">
          <div className="mb-7 flex flex-wrap items-start justify-between gap-4 border-b border-white/[0.07] pb-5">
            <div><p className="text-xs uppercase tracking-[0.16em] text-zinc-600">Project editor</p><h2 className="mt-1 font-heading text-2xl font-semibold">{selected ? 'Edit project' : 'New project'}</h2></div>
            <div className="flex items-center gap-2">
              <button type="button" title="Move project up" onClick={() => moveProject(-1)} className="rounded-lg border border-white/10 p-2 text-zinc-500 hover:text-white"><ArrowUp className="h-4 w-4" /></button>
              <button type="button" title="Move project down" onClick={() => moveProject(1)} className="rounded-lg border border-white/10 p-2 text-zinc-500 hover:text-white"><ArrowDown className="h-4 w-4" /></button>
              {selected && <button type="button" onClick={deleteProject} disabled={busy} aria-label="Delete project" className="rounded-lg border border-red-400/20 p-2 text-red-300/70 transition hover:bg-red-400/10 hover:text-red-200 disabled:opacity-50"><Trash2 className="h-4 w-4" /></button>}
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <label className="block text-xs font-medium text-zinc-400">Project title<input value={form.title} onChange={(event) => updateField('title', event.target.value)} placeholder="Project name" className={inputClass} required /></label>
            <label className="block text-xs font-medium text-zinc-400">URL slug<input value={form.id} onChange={(event) => updateField('id', event.target.value)} placeholder="project-name" className={inputClass} required /></label>
            <label className="block text-xs font-medium text-zinc-400 md:col-span-2">Short description<textarea rows={2} value={form.desc} onChange={(event) => updateField('desc', event.target.value)} className={areaClass} /></label>
            <label className="block text-xs font-medium text-zinc-400">Category<input value={form.category} onChange={(event) => updateField('category', event.target.value)} placeholder="Web App" className={inputClass} /></label>
            <label className="block text-xs font-medium text-zinc-400">Technology stack<input value={form.stack} onChange={(event) => updateField('stack', event.target.value)} placeholder="Next.js, Supabase, Tailwind" className={inputClass} /></label>
            <label className="block text-xs font-medium text-zinc-400">Live project URL<input type="url" value={form.live || ''} onChange={(event) => updateField('live', event.target.value)} placeholder="https://" className={inputClass} /></label>
            <label className="block text-xs font-medium text-zinc-400">Source code URL<input type="url" value={form.github || ''} onChange={(event) => updateField('github', event.target.value)} placeholder="https://github.com/" className={inputClass} /></label>
            <label className="block text-xs font-medium text-zinc-400 md:col-span-2">Banner image URL<input value={form.banner || ''} onChange={(event) => updateField('banner', event.target.value)} placeholder="Paste an image URL or upload below" className={inputClass} /></label>
            <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-white/15 bg-black/10 px-4 py-4 text-sm text-zinc-400 transition hover:border-[#F59E0B]/40 hover:text-zinc-200 md:col-span-2">
              <ImagePlus className="h-4 w-4 text-[#F59E0B]" /> Upload banner image
              <input type="file" accept="image/png,image/jpeg,image/webp,image/avif" className="sr-only" onChange={(event) => uploadImage(event.target.files?.[0])} />
            </label>
          </div>

          <div className="my-8 border-t border-white/[0.07]" />
          <h3 className="mb-5 text-sm font-semibold text-zinc-200">Case study content</h3>
          <div className="grid gap-5 md:grid-cols-2">
            {[
              ['overview', 'Overview'], ['problem', 'The problem'], ['solution', 'The solution'], ['outcome', 'Outcome'],
            ].map(([key, label]) => (
              <label key={key} className="block text-xs font-medium text-zinc-400">{label}<textarea rows={4} value={form.caseStudy[key] || ''} onChange={(event) => updateCaseStudy(key, event.target.value)} className={areaClass} /></label>
            ))}
            <div className="md:col-span-2">
              <div className="mb-3 flex items-center justify-between gap-3"><p className="text-xs font-medium text-zinc-400">Additional case study sections</p><button type="button" onClick={() => updateCaseStudy('sections', [...(form.caseStudy.sections || []), { heading: '', body: '' }])} className="text-xs text-[#F5B942] hover:text-[#FFD477]">+ Add section</button></div>
              <div className="space-y-3">
                {(form.caseStudy.sections || []).map((section, index) => <div key={index} className="grid gap-3 rounded-xl border border-white/[0.07] bg-black/10 p-3 sm:grid-cols-[0.7fr_1.3fr_auto]">
                  <input aria-label="Section heading" value={section.heading || ''} onChange={(event) => updateCaseStudy('sections', form.caseStudy.sections.map((item, i) => i === index ? { ...item, heading: event.target.value } : item))} placeholder="Section heading" className="h-10 rounded-lg border border-white/10 bg-[#111113] px-3 text-xs text-white outline-none focus:border-[#F59E0B]/60" />
                  <textarea aria-label="Section body" rows={2} value={section.body || ''} onChange={(event) => updateCaseStudy('sections', form.caseStudy.sections.map((item, i) => i === index ? { ...item, body: event.target.value } : item))} placeholder="Section details" className="rounded-lg border border-white/10 bg-[#111113] px-3 py-2 text-xs leading-5 text-white outline-none focus:border-[#F59E0B]/60" />
                  <button type="button" onClick={() => updateCaseStudy('sections', form.caseStudy.sections.filter((_, i) => i !== index))} aria-label="Remove section" className="h-9 rounded-lg border border-white/10 px-3 text-xs text-zinc-500 hover:text-white">Remove</button>
                </div>)}
              </div>
            </div>
            <label className="block text-xs font-medium text-zinc-400 md:col-span-2">Tools used<textarea rows={2} value={(form.caseStudy.tools || []).join(', ')} onChange={(event) => updateCaseStudy('tools', event.target.value.split(',').map((item) => item.trim()).filter(Boolean))} placeholder="Figma, Next.js, PostgreSQL" className={areaClass} /></label>
            <div className="md:col-span-2">
              <label className="block text-xs font-medium text-zinc-400">Gallery images</label>
              <div className="mt-2 space-y-2">
                {(form.caseStudy.images || []).map((url, index) => <div key={`${url}-${index}`} className="flex gap-2"><input value={url} onChange={(event) => updateCaseStudy('images', form.caseStudy.images.map((image, i) => i === index ? event.target.value : image))} className="h-10 min-w-0 flex-1 rounded-lg border border-white/10 bg-[#111113] px-3 text-xs text-white outline-none focus:border-[#F59E0B]/60" /><button type="button" onClick={() => updateCaseStudy('images', form.caseStudy.images.filter((_, i) => i !== index))} aria-label="Remove gallery image" className="rounded-lg border border-white/10 px-3 text-zinc-500 hover:text-white">×</button></div>)}
              </div>
              <label className="mt-3 flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-white/15 px-4 py-3 text-xs text-zinc-500 transition hover:border-[#F59E0B]/40 hover:text-zinc-200">
                <ImagePlus className="h-4 w-4 text-[#F59E0B]" /> Upload gallery images
                <input type="file" multiple accept="image/png,image/jpeg,image/webp,image/avif" className="sr-only" onChange={async (event) => { for (const file of Array.from(event.target.files || [])) await uploadImage(file, true); event.target.value = ''; }} />
              </label>
              <button type="button" onClick={() => updateCaseStudy('images', [...(form.caseStudy.images || []), ''])} className="mt-2 text-xs text-[#F5B942] hover:text-[#FFD477]">+ Add image URL</button>
            </div>
          </div>

          <div className="my-8 border-t border-white/[0.07]" />
          <div className="flex flex-wrap gap-x-7 gap-y-3">
            {[
              ['featured', 'Feature on homepage'], ['top', 'Prioritize in related projects'], ['published', 'Published on site'],
            ].map(([key, label]) => <label key={key} className="flex items-center gap-2.5 text-sm text-zinc-400"><input type="checkbox" checked={Boolean(form[key])} onChange={(event) => updateField(key, event.target.checked)} className="h-4 w-4 accent-[#F59E0B]" />{label}</label>)}
          </div>

          <div className="mt-8 flex flex-col-reverse items-start justify-between gap-4 border-t border-white/[0.07] pt-5 sm:flex-row sm:items-center">
            <p role="status" aria-live="polite" className="text-xs leading-5 text-zinc-500">{status}</p>
            <button type="submit" disabled={busy || !isSupabaseConfigured} className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#F59E0B] px-5 text-sm font-semibold text-[#17120A] transition hover:bg-[#FBBF24] disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"><Save className="h-4 w-4" />{busy ? 'Working…' : 'Save project'}</button>
          </div>
        </form>
      </div>
    </main>
  );
}
