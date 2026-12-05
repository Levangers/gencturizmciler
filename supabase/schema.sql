-- Create a Supabase project, then run this script in SQL Editor.
-- Create/invite the first user in Authentication > Users, then add their UUID below.

create extension if not exists pgcrypto;

create table if not exists public.articles (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  summary text not null default '',
  body text not null default '',
  category text not null default '',
  image_url text,
  published boolean not null default false,
  published_at timestamptz,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.admin_users
    where user_id = (select auth.uid())
  );
$$;

revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to authenticated;

alter table public.articles enable row level security;
alter table public.admin_users enable row level security;

drop policy if exists "Published articles are public" on public.articles;
create policy "Published articles are public" on public.articles
  for select to anon, authenticated using (published or (select public.is_admin()));
drop policy if exists "Admins manage articles" on public.articles;
create policy "Admins manage articles" on public.articles
  for all to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));
drop policy if exists "Admins can read their own role" on public.admin_users;
create policy "Admins can read their own role" on public.admin_users
  for select to authenticated using (user_id = (select auth.uid()));

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('article-images', 'article-images', true, 5242880, array['image/jpeg','image/png','image/webp','image/gif'])
on conflict (id) do update set public = true, file_size_limit = 5242880, allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Public can view article images" on storage.objects;
create policy "Public can view article images" on storage.objects
  for select using (bucket_id = 'article-images');
drop policy if exists "Admins upload article images" on storage.objects;
create policy "Admins upload article images" on storage.objects
  for insert to authenticated with check (bucket_id = 'article-images' and (select public.is_admin()));
drop policy if exists "Admins update article images" on storage.objects;
create policy "Admins update article images" on storage.objects
  for update to authenticated using (bucket_id = 'article-images' and (select public.is_admin())) with check (bucket_id = 'article-images' and (select public.is_admin()));
drop policy if exists "Admins delete article images" on storage.objects;
create policy "Admins delete article images" on storage.objects
  for delete to authenticated using (bucket_id = 'article-images' and (select public.is_admin()));

-- After inviting the administrator in Supabase Auth, grant access by UUID:
-- insert into public.admin_users (user_id) values ('AUTH_USER_UUID');
