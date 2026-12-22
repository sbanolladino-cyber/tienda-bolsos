-- SOLVIBEL: contenido editable de la página de inicio.
-- Ejecutar UNA sola vez en Supabase > SQL Editor. No es necesario volver a ejecutar schema.sql.

create table if not exists public.homepage_media (
  slot text primary key check (slot in ('hero','category_women','category_men','category_kids','editorial')),
  image_url text not null,
  updated_at timestamptz not null default now()
);

alter table public.homepage_media enable row level security;

drop policy if exists "Public can read homepage media" on public.homepage_media;
create policy "Public can read homepage media"
on public.homepage_media for select using (true);

drop policy if exists "Admins manage homepage media" on public.homepage_media;
create policy "Admins manage homepage media"
on public.homepage_media for all
using (public.is_admin())
with check (public.is_admin());
