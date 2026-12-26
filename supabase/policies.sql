-- Central de Preparação Policial 2.0
-- Execute no SQL Editor do projeto Supabase central-policial-2.
-- Não apaga dados nem altera o conteúdo de dados_app.
alter table public.dados_app enable row level security;

do $$
begin
  if not exists (select 1 from pg_policies where schemaname='public' and tablename='dados_app' and policyname='usuario pode consultar seus dados') then
    create policy "usuario pode consultar seus dados" on public.dados_app
      for select to authenticated using (auth.uid() = usuario_id);
  end if;
  if not exists (select 1 from pg_policies where schemaname='public' and tablename='dados_app' and policyname='usuario pode inserir seus dados') then
    create policy "usuario pode inserir seus dados" on public.dados_app
      for insert to authenticated with check (auth.uid() = usuario_id);
  end if;
  if not exists (select 1 from pg_policies where schemaname='public' and tablename='dados_app' and policyname='usuario pode excluir seus dados') then
    create policy "usuario pode excluir seus dados" on public.dados_app
      for delete to authenticated using (auth.uid() = usuario_id);
  end if;
end $$;

-- A política UPDATE existente ("usuario pode atualizar seus dados")
-- deve manter USING e WITH CHECK = (auth.uid() = usuario_id).
