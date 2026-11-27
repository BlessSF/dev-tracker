-- Dev Tracker schema
-- Run this once in Supabase: Dashboard -> SQL Editor -> New query -> paste -> Run

-- ---------- Systems (your projects) ----------
create table if not exists public.systems (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null default auth.uid() references auth.users (id) on delete cascade,
  name        text not null check (char_length(name) between 1 and 100),
  description text,
  color       text not null default '#6366f1',
  status      text not null default 'active' check (status in ('active', 'paused', 'done')),
  created_at  timestamptz not null default now()
);

-- ---------- Tasks ----------
create table if not exists public.tasks (
  id           uuid primary key default gen_random_uuid(),
  user_id      uuid not null default auth.uid() references auth.users (id) on delete cascade,
  system_id    uuid not null references public.systems (id) on delete cascade,
  title        text not null check (char_length(title) between 1 and 300),
  done         boolean not null default false,
  weight       int not null default 1 check (weight between 1 and 10), -- for weighted progress later
  completed_at timestamptz,
  created_at   timestamptz not null default now()
);

create index if not exists tasks_system_id_idx on public.tasks (system_id);
create index if not exists tasks_completed_at_idx on public.tasks (user_id, completed_at desc);
create index if not exists systems_user_id_idx on public.systems (user_id);

-- ---------- Row Level Security: you only ever see your own rows ----------
alter table public.systems enable row level security;
alter table public.tasks   enable row level security;

drop policy if exists "own systems" on public.systems;
create policy "own systems" on public.systems
  for all to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));

drop policy if exists "own tasks" on public.tasks;
create policy "own tasks" on public.tasks
  for all to authenticated
  using (user_id = (select auth.uid()))
  with check (
    user_id = (select auth.uid())
    and exists (select 1 from public.systems s where s.id = system_id and s.user_id = (select auth.uid()))
  );
