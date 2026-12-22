-- SOLVIBEL: calendario de colecciones y relación con productos.
create table if not exists public.collections (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  description text,
  release_date date not null,
  status text not null default 'new' check (status in ('new','past')),
  cover_image text,
  published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create table if not exists public.collection_products (
  collection_id uuid not null references public.collections(id) on delete cascade,
  product_id uuid not null references public.products(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key(collection_id,product_id)
);
create index if not exists collections_release_date_idx on public.collections(release_date desc);
create index if not exists collection_products_product_id_idx on public.collection_products(product_id);
alter table public.collections enable row level security;
alter table public.collection_products enable row level security;
drop policy if exists "Public can read published collections" on public.collections;
create policy "Public can read published collections" on public.collections for select using (published = true or public.is_admin());
drop policy if exists "Admins manage collections" on public.collections;
create policy "Admins manage collections" on public.collections for all using (public.is_admin()) with check (public.is_admin());
drop policy if exists "Public can read products in published collections" on public.collection_products;
create policy "Public can read products in published collections" on public.collection_products for select using (exists(select 1 from public.collections c where c.id=collection_id and c.published=true));
drop policy if exists "Admins manage collection products" on public.collection_products;
create policy "Admins manage collection products" on public.collection_products for all using (public.is_admin()) with check (public.is_admin());
