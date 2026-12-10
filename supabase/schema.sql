-- Run this once in the Supabase SQL Editor.
-- Create the first Auth user in Supabase Auth, then add their user UUID to dashboard_admins.
-- After creating the Auth user, run:
-- insert into public.dashboard_admins (user_id)
-- select id from auth.users where email = lower('your-admin-email')
-- on conflict (user_id) do nothing;

create table if not exists public.dashboard_admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

alter table public.dashboard_admins enable row level security;
revoke all on public.dashboard_admins from anon, authenticated;

create or replace function public.is_dashboard_admin()
returns boolean
language sql
stable
security definer
set search_path = public, pg_temp
as $$
  select exists (
    select 1
    from public.dashboard_admins
    where user_id = (select auth.uid())
  );
$$;

revoke all on function public.is_dashboard_admin() from public;
grant execute on function public.is_dashboard_admin() to authenticated;

create table if not exists public.projects (
  id text primary key,
  title text not null,
  description text not null default '',
  stack text[] not null default '{}',
  live_url text,
  github_url text,
  banner_url text,
  color text not null default 'from-amber-500/20 to-yellow-500/20',
  category text not null default 'Web App',
  featured boolean not null default false,
  top_project boolean not null default false,
  published boolean not null default true,
  sort_order integer not null default 0,
  case_study jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.projects enable row level security;
grant select on public.projects to anon, authenticated;
grant insert, update, delete on public.projects to authenticated;

drop policy if exists "Public can read published projects" on public.projects;
create policy "Public can read published projects"
  on public.projects for select to anon, authenticated
  using (published or (select public.is_dashboard_admin()));

drop policy if exists "Dashboard admins manage projects" on public.projects;
create policy "Dashboard admins manage projects"
  on public.projects for all to authenticated
  using ((select public.is_dashboard_admin()))
  with check ((select public.is_dashboard_admin()));

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('project-images', 'project-images', true, 10485760, array['image/jpeg', 'image/png', 'image/webp', 'image/avif'])
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Dashboard admins upload project images" on storage.objects;
create policy "Dashboard admins upload project images"
  on storage.objects for insert to authenticated
  with check (bucket_id = 'project-images' and (select public.is_dashboard_admin()));

drop policy if exists "Dashboard admins update project images" on storage.objects;
create policy "Dashboard admins update project images"
  on storage.objects for update to authenticated
  using (bucket_id = 'project-images' and (select public.is_dashboard_admin()))
  with check (bucket_id = 'project-images' and (select public.is_dashboard_admin()));

drop policy if exists "Dashboard admins delete project images" on storage.objects;
create policy "Dashboard admins delete project images"
  on storage.objects for delete to authenticated
  using (bucket_id = 'project-images' and (select public.is_dashboard_admin()));
