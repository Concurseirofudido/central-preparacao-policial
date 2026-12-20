-- Central de Preparação Policial: armazenamento privado por usuário
create table if not exists public.study_data (
  user_id uuid primary key references auth.users(id) on delete cascade,
  payload jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
alter table public.study_data enable row level security;
drop policy if exists "Usuário lê seus próprios dados" on public.study_data;
drop policy if exists "Usuário insere seus próprios dados" on public.study_data;
drop policy if exists "Usuário atualiza seus próprios dados" on public.study_data;
create policy "Usuário lê seus próprios dados" on public.study_data
  for select to authenticated using (auth.uid() = user_id);
create policy "Usuário insere seus próprios dados" on public.study_data
  for insert to authenticated with check (auth.uid() = user_id);
create policy "Usuário atualiza seus próprios dados" on public.study_data
  for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
grant select, insert, update on public.study_data to authenticated;
