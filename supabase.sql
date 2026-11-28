-- À coller dans Supabase : SQL Editor → New query → Run.
-- Fonctionne dans un nouveau projet comme dans celui de Philosophie L3 : la table d'Aleph a son propre nom.
-- Une ligne par groupe de données (progression, quiz, réglages), par compte.
create table if not exists public.aleph_progress (
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  grp text not null,
  data jsonb not null,
  t bigint not null default 0,
  updated_at timestamptz not null default now(),
  primary key (user_id, grp)
);

alter table public.aleph_progress enable row level security;

-- Chacun ne voit et ne modifie que ses propres lignes.
drop policy if exists "aleph_progress_own_rows" on public.aleph_progress;
create policy "aleph_progress_own_rows" on public.aleph_progress
  for all to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create or replace function public.aleph_progress_touch() returns trigger language plpgsql as $$
begin new.updated_at := now(); return new; end $$;
drop trigger if exists aleph_progress_touch on public.aleph_progress;
create trigger aleph_progress_touch before update on public.aleph_progress
  for each row execute function public.aleph_progress_touch();

-- Accès à la table pour les comptes connectés (les nouveaux projets Supabase ne l'accordent plus automatiquement).
grant select, insert, update, delete on table public.aleph_progress to authenticated;
-- Prise en compte immédiate par l'API.
notify pgrst, 'reload schema';
