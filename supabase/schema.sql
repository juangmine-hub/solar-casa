-- Run once in the SQL editor of your designated Supabase project.
create table if not exists public.solar_records (
 owner_id uuid not null references auth.users(id) on delete cascade,
 id uuid not null,
 kind text not null check (kind in ('reading','config','incident','decision')),
 payload jsonb not null check (jsonb_typeof(payload)='object'),
 updated_at timestamptz not null default now(),
 primary key (owner_id,id)
);
alter table public.solar_records enable row level security;
alter table public.solar_records force row level security;
revoke all on public.solar_records from anon;
grant select,insert,update,delete on public.solar_records to authenticated;
create policy solar_read_own on public.solar_records for select to authenticated using ((select auth.uid())=owner_id);
create policy solar_insert_own on public.solar_records for insert to authenticated with check ((select auth.uid())=owner_id);
create policy solar_update_own on public.solar_records for update to authenticated using ((select auth.uid())=owner_id) with check ((select auth.uid())=owner_id);
create policy solar_delete_own on public.solar_records for delete to authenticated using ((select auth.uid())=owner_id);
