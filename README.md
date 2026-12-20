# Central de Preparação Policial — nova versão em avaliação

Esta implementação está isolada na branch `rebuild/central-policial-preview`. A branch `main` e o aplicativo anterior foram preservados.

## Recursos implementados nesta primeira entrega
- Interface responsiva em português, com painel, missão diária, cronograma, matérias, revisões, professor orientador por regras, prioridade de conteúdos, desempenho, histórico e backup.
- Missão inicial em **Direito Penal** e **Língua Portuguesa**.
- Registro manual de questões externas (total/acertos/erros), tempo, tópico e dificuldade.
- Recomendações de quantidade de questões ajustadas ao desempenho.
- Revisões automáticas em 1, 7, 15, 30 e 90 dias.
- Persistência Supabase com isolamento por usuário (RLS), mediante aplicação do SQL.
- Nenhuma API paga ou banco de questões embutido.

## Configuração obrigatória do banco
No projeto Supabase já associado ao app, abra **SQL Editor**, crie uma consulta, cole e execute o conteúdo de `supabase/schema.sql`. O navegador usa somente a chave publicável; nunca coloque chave service_role no front-end.

## Prévia
A branch pode gerar uma prévia de deploy se o projeto Vercel estiver conectado ao GitHub e as prévias de branch estiverem habilitadas. Não mescle esta branch em `main` nem publique como produção antes de revisar a prévia.

## Limites transparentes
- A matriz de conteúdos é uma trilha inicial ampla, não uma auditoria completa de todos os editais vigentes. A incidência de cobrança está classificada qualitativamente; não há percentuais inventados. Para frequências numéricas, é necessário cadastrar/analisar provas identificadas por banca e ano.
- O professor desta versão usa regras locais e dados registrados; não é um modelo generativo/IA externa.
- A reorganização por falta registra o dia e mantém a trilha sem sobrecarregar o dia seguinte; a redistribuição avançada por capacidade semanal e vencimento de revisões ainda precisa de uma etapa adicional.
- O login depende das configurações de autenticação já existentes no Supabase.
