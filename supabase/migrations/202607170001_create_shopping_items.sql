-- CompraFácil: esquema educativo de lista compartida.
-- pgcrypto proporciona gen_random_uuid() para identificadores seguros.
create extension if not exists pgcrypto;

-- Limita las categorías a los valores que conoce la aplicación.
create type public.shopping_category as enum (
  'produce', 'dairy', 'meat', 'bakery', 'frozen', 'beverages', 'household', 'personal_care', 'other'
);

create table public.shopping_items (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(btrim(name)) between 2 and 100),
  quantity integer not null default 1 check (quantity between 1 and 99),
  category public.shopping_category not null default 'other',
  is_purchased boolean not null default false,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

comment on table public.shopping_items is 'Lista compartida de CompraFácil. No guardar información privada.';
comment on column public.shopping_items.updated_at is 'Se actualiza automáticamente mediante el trigger set_updated_at.';

create index shopping_items_is_purchased_idx on public.shopping_items (is_purchased);
create index shopping_items_category_idx on public.shopping_items (category);
create index shopping_items_created_at_idx on public.shopping_items (created_at desc);

-- Mantiene la hora de actualización en UTC para cada modificación.
create or replace function public.set_updated_at()
returns trigger language plpgsql security invoker set search_path = '' as $$
begin
  new.updated_at = timezone('utc', now());
  return new;
end;
$$;

create trigger shopping_items_set_updated_at
before update on public.shopping_items
for each row execute function public.set_updated_at();

-- RLS se mantiene activado explícitamente. Estas políticas públicas son SOLO
-- para esta demo sin autenticación; reemplázalas por políticas por usuario al añadir auth.
alter table public.shopping_items enable row level security;
create policy "Public can read shopping items" on public.shopping_items for select to anon using (true);
create policy "Public can create shopping items" on public.shopping_items for insert to anon with check (true);
create policy "Public can update shopping items" on public.shopping_items for update to anon using (true) with check (true);
create policy "Public can delete shopping items" on public.shopping_items for delete to anon using (true);
