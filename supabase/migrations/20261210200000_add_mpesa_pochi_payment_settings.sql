alter table public.orders
  add column if not exists mpesa_confirmation_message text not null default '';

create table if not exists public.payment_settings (
  id text primary key default 'default' check (id = 'default'),
  pochi_number text not null default '0141 396259',
  updated_at timestamptz not null default now()
);

insert into public.payment_settings (id, pochi_number)
values ('default', '0141 396259')
on conflict (id) do nothing;

alter table public.payment_settings enable row level security;

drop policy if exists "payment_settings_read_public" on public.payment_settings;
create policy "payment_settings_read_public"
  on public.payment_settings
  for select
  to anon, authenticated
  using (true);

drop policy if exists "payment_settings_update_authorized_admin" on public.payment_settings;
create policy "payment_settings_update_authorized_admin"
  on public.payment_settings
  for update
  to authenticated
  using (lower(coalesce(auth.jwt() ->> 'email', '')) = 'marketrisedigital254@gmail.com')
  with check (lower(coalesce(auth.jwt() ->> 'email', '')) = 'marketrisedigital254@gmail.com');

drop policy if exists "payment_settings_insert_authorized_admin" on public.payment_settings;
create policy "payment_settings_insert_authorized_admin"
  on public.payment_settings
  for insert
  to authenticated
  with check (lower(coalesce(auth.jwt() ->> 'email', '')) = 'marketrisedigital254@gmail.com');

grant select on public.payment_settings to anon, authenticated;
grant update, insert on public.payment_settings to authenticated;
