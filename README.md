# Central de Preparação Policial 2.0

Aplicação web de preparação para Polícia Penal MS (prioridade principal), PMMS (complementar) e PRF (objetivo de longo prazo).

## Estrutura atual
- `index.html`: aplicação web, autenticação Supabase e sincronização dos dados.
- `supabase/policies.sql`: políticas RLS necessárias para leitura, inserção e exclusão seguras por usuário. A política UPDATE existente deve manter `auth.uid() = usuario_id` em USING e WITH CHECK.

## Rotina de estudos
- Português de segunda a sexta.
- Segunda matéria em ciclo: Penal, Raciocínio Lógico, Constitucional, Administrativo e Legislação Especial.
- Duas sessões de até 90 minutos por dia útil.
- Registro de sessão separado do planejamento: matéria, assunto, tempo, material, questões, acertos, dificuldade e observações.
- Sessões abaixo de 90 minutos ficam parciais; não são marcadas como concluídas.
- O histórico anterior não deve ser apagado por migrações de cronograma.

## Configuração Supabase
Projeto: `central-policial-2`.
Tabela: `public.dados_app`, com `usuario_id`, `dados` e `atualizado_em`.
Execute `supabase/policies.sql` no SQL Editor do projeto para garantir SELECT, INSERT e DELETE por proprietário. Confirme também a policy UPDATE existente.
Nunca coloque a chave `service_role` no navegador; a chave publicável usada pelo app pode permanecer no frontend.

## Limitações conhecidas / validação pendente
- A sincronização real depende de as policies RLS estarem aplicadas e de testar login em uma conta autenticada.
- O mentor é baseado em regras locais e nos resultados informados pelo estudante; não usa API paga de IA.
- Questões e gabaritos são fornecidos pelo estudante via QConcursos/Estratégia; o app não acessa contas externas automaticamente.
- Antes de publicar em produção, validar persistência após atualizar a página, sair/entrar e acessar em outro dispositivo.
