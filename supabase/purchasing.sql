-- SOLVIBEL · Área privada de compras
-- Ejecutar una sola vez en Supabase > SQL Editor antes de habilitar cuentas de compras.

alter table public.profiles drop constraint if exists profiles_role_check;
alter table public.profiles add constraint profiles_role_check
  check (role in ('admin','customer','purchasing'));

create or replace function public.is_purchasing()
returns boolean language sql stable security definer set search_path = public
as $$ select exists(select 1 from public.profiles where id = auth.uid() and role = 'purchasing'); $$;

create table if not exists public.purchase_requests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  status text not null default 'pending' check (status in ('pending','reviewing','approved','completed','cancelled')),
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.purchase_request_items (
  id uuid primary key default gen_random_uuid(),
  request_id uuid not null references public.purchase_requests(id) on delete cascade,
  product_id uuid references public.products(id) on delete set null,
  variant_id uuid references public.product_variants(id) on delete set null,
  product_name text not null,
  product_reference text,
  color_name text not null,
  quantity integer not null check (quantity > 0),
  image_url text
);

create table if not exists public.purchase_favorites (
  user_id uuid not null references auth.users(id) on delete cascade,
  product_id uuid not null references public.products(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key(user_id, product_id)
);

alter table public.purchase_requests enable row level security;
alter table public.purchase_request_items enable row level security;
alter table public.purchase_favorites enable row level security;

drop policy if exists "Purchasers read own requests" on public.purchase_requests;
create policy "Purchasers read own requests" on public.purchase_requests
for select using (auth.uid() = user_id or public.is_admin());

drop policy if exists "Purchasers create own requests" on public.purchase_requests;
create policy "Purchasers create own requests" on public.purchase_requests
for insert with check (auth.uid() = user_id and (public.is_purchasing() or public.is_admin()));

drop policy if exists "Admins update purchase requests" on public.purchase_requests;
create policy "Admins update purchase requests" on public.purchase_requests
for update using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Purchasers read request items" on public.purchase_request_items;
create policy "Purchasers read request items" on public.purchase_request_items
for select using (exists(select 1 from public.purchase_requests r where r.id = request_id and (r.user_id = auth.uid() or public.is_admin())));

drop policy if exists "Purchasers add items to own requests" on public.purchase_request_items;
create policy "Purchasers add items to own requests" on public.purchase_request_items
for insert with check (exists(select 1 from public.purchase_requests r where r.id = request_id and r.user_id = auth.uid() and (public.is_purchasing() or public.is_admin())));

drop policy if exists "Admins manage request items" on public.purchase_request_items;
create policy "Admins manage request items" on public.purchase_request_items
for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Purchasers manage own favorites" on public.purchase_favorites;
create policy "Purchasers manage own favorites" on public.purchase_favorites
for all using (auth.uid() = user_id and (public.is_purchasing() or public.is_admin()))
with check (auth.uid() = user_id and (public.is_purchasing() or public.is_admin()));

create index if not exists purchase_requests_user_created_idx on public.purchase_requests(user_id, created_at desc);
create index if not exists purchase_request_items_request_idx on public.purchase_request_items(request_id);
