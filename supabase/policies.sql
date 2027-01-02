-- Mentor Policial PPMS/PMMS
-- Idempotente: cria a tabela se necessário e restringe cada linha ao próprio usuário.
create table if not exists public.dados_app (
  usuario_id uuid primary key references auth.users(id) on delete cascade,
  dados jsonb not null default '{}'::jsonb,
  atualizado_em timestamptz not null default now()
);

alter table public.dados_app enable row level security;

drop policy if exists "usuario pode consultar seus dados" on public.dados_app;
create policy "usuario pode consultar seus dados" on public.dados_app
  for select to authenticated using (auth.uid() = usuario_id);

drop policy if exists "usuario pode inserir seus dados" on public.dados_app;
create policy "usuario pode inserir seus dados" on public.dados_app
  for insert to authenticated with check (auth.uid() = usuario_id);

drop policy if exists "usuario pode atualizar seus dados" on public.dados_app;
create policy "usuario pode atualizar seus dados" on public.dados_app
  for update to authenticated
  using (auth.uid() = usuario_id)
  with check (auth.uid() = usuario_id);

drop policy if exists "usuario pode excluir seus dados" on public.dados_app;
create policy "usuario pode excluir seus dados" on public.dados_app
  for delete to authenticated using (auth.uid() = usuario_id);

grant select, insert, update, delete on public.dados_app to authenticated;
