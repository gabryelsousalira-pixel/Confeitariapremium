-- =====================================================================
-- MAISON DOUCE — banco de dados, segurança (RLS) e armazenamento
-- Cole TUDO no Supabase → SQL Editor → Run. Pode rodar mais de uma vez.
-- =====================================================================

-- 1) Administradores autorizados ---------------------------------------
create table if not exists public.admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  email text,
  created_at timestamptz not null default now()
);
alter table public.admins enable row level security;

drop policy if exists "admin le o proprio registro" on public.admins;
create policy "admin le o proprio registro" on public.admins
  for select to authenticated using (user_id = auth.uid());
-- (sem policies de escrita: administradores só são adicionados pelo SQL Editor)

create or replace function public.is_admin()
returns boolean
language sql stable security definer
set search_path = public
as $$ select exists (select 1 from public.admins a where a.user_id = auth.uid()) $$;

revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to anon, authenticated;

-- 2) Configurações do site (tema, textos, contatos, localização, imagens)
create table if not exists public.site_settings (
  key text primary key,
  value jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  updated_by uuid references auth.users(id) on delete set null
);

create or replace function public.touch_updated_at()
returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end $$;

drop trigger if exists trg_site_settings_touch on public.site_settings;
create trigger trg_site_settings_touch before update on public.site_settings
  for each row execute function public.touch_updated_at();

-- 3) Produtos ------------------------------------------------------------
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  short_name text,
  subtitle text,
  description text,
  price numeric(10,2) not null default 0 check (price >= 0),
  photo_url text,
  colors jsonb not null default '{}'::jsonb,
  active boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
drop trigger if exists trg_products_touch on public.products;
create trigger trg_products_touch before update on public.products
  for each row execute function public.touch_updated_at();

-- 4) Banners -------------------------------------------------------------
create table if not exists public.banners (
  id uuid primary key default gen_random_uuid(),
  title text,
  subtitle text,
  image_url text,
  button_text text,
  button_link text,
  position text not null default 'inicio' check (position in ('inicio','meio','final')),
  active boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
drop trigger if exists trg_banners_touch on public.banners;
create trigger trg_banners_touch before update on public.banners
  for each row execute function public.touch_updated_at();

-- 5) Avaliações ----------------------------------------------------------
create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  photo_url text,
  text text not null,
  stars integer not null default 5 check (stars between 1 and 5),
  active boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
drop trigger if exists trg_reviews_touch on public.reviews;
create trigger trg_reviews_touch before update on public.reviews
  for each row execute function public.touch_updated_at();

-- 6) Histórico de alterações (somente administradores) -------------------
create table if not exists public.activity_log (
  id bigint generated always as identity primary key,
  user_email text,
  action text not null,
  entity text,
  detail text,
  created_at timestamptz not null default now()
);

-- 7) RLS: visitantes só LEEM o que é público; só admin ESCREVE -----------
alter table public.site_settings enable row level security;
alter table public.products      enable row level security;
alter table public.banners       enable row level security;
alter table public.reviews       enable row level security;
alter table public.activity_log  enable row level security;

-- site_settings
drop policy if exists "leitura publica" on public.site_settings;
create policy "leitura publica" on public.site_settings for select to anon, authenticated using (true);
drop policy if exists "admin escreve" on public.site_settings;
create policy "admin escreve" on public.site_settings for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

-- products / banners / reviews: público vê só os ativos; admin vê e edita tudo
do $$
declare t text;
begin
  foreach t in array array['products','banners','reviews'] loop
    execute format('drop policy if exists "leitura publica" on public.%I', t);
    execute format('create policy "leitura publica" on public.%I for select to anon, authenticated using (active or public.is_admin())', t);
    execute format('drop policy if exists "admin escreve" on public.%I', t);
    execute format('create policy "admin escreve" on public.%I for all to authenticated using (public.is_admin()) with check (public.is_admin())', t);
  end loop;
end $$;

-- activity_log
drop policy if exists "admin le" on public.activity_log;
create policy "admin le" on public.activity_log for select to authenticated using (public.is_admin());
drop policy if exists "admin registra" on public.activity_log;
create policy "admin registra" on public.activity_log for insert to authenticated with check (public.is_admin());

-- 8) Storage: bucket público para leitura; somente admin envia/apaga ------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('site-images', 'site-images', true, 8388608,
        array['image/jpeg','image/png','image/webp','image/gif','image/avif'])
on conflict (id) do update
  set public = true,
      file_size_limit = 8388608,
      allowed_mime_types = array['image/jpeg','image/png','image/webp','image/gif','image/avif'];

drop policy if exists "admin lista imagens" on storage.objects;
create policy "admin lista imagens" on storage.objects for select to authenticated
  using (bucket_id = 'site-images' and public.is_admin());

drop policy if exists "admin envia imagens" on storage.objects;
create policy "admin envia imagens" on storage.objects for insert to authenticated
  with check (bucket_id = 'site-images' and public.is_admin());

drop policy if exists "admin altera imagens" on storage.objects;
create policy "admin altera imagens" on storage.objects for update to authenticated
  using (bucket_id = 'site-images' and public.is_admin())
  with check (bucket_id = 'site-images' and public.is_admin());

drop policy if exists "admin apaga imagens" on storage.objects;
create policy "admin apaga imagens" on storage.objects for delete to authenticated
  using (bucket_id = 'site-images' and public.is_admin());

-- 9) DEPOIS de criar seu usuário em Authentication → Users, rode (troque o e-mail):
-- insert into public.admins (user_id, email)
-- select id, email from auth.users where email = 'SEU-EMAIL@exemplo.com'
-- on conflict (user_id) do nothing;
