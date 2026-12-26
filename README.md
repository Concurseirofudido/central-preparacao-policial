# Central de Preparação Policial 2.0

Aplicação web de acompanhamento da preparação para Polícia Penal MS (prioridade principal), PMMS (complementar) e PRF (objetivo de longo prazo).

## Rotina de estudos
- Português todos os dias, inclusive sábados e domingos.
- Uma segunda matéria em rodízio contínuo: Penal, Constitucional, Administrativo, Raciocínio Lógico, Processo Penal, Legislação Penitenciária MS, Informática, LEP e demais disciplinas cadastradas.
- Duas matérias por dia, com meta de 90 minutos por matéria (aproximadamente 3 horas diárias).
- A missão mostra o assunto seguinte da matéria; o histórico real orienta a retomada de assuntos com dificuldade.
- O cronograma distingue planejamento de execução. Apenas sessões efetivamente registradas contam como estudo realizado.
- Sessões parciais são permitidas. A matéria do dia só fica concluída quando os registros somarem 90 minutos naquela data; a conclusão é recalculada a partir das sessões reais, nunca apenas pelo planejamento.
- A próxima missão fica visível antecipadamente. Ao concluir as duas matérias, o aplicativo confirma a missão seguinte do dia posterior, sem repetir o par concluído.
- Pendências de dias anteriores são redistribuídas automaticamente após carregar os dados da conta, mantendo Português diário e deslocando a sequência da segunda matéria, sem apagar o histórico ou marcar estudo não realizado como concluído.
- A versão 9 do motor do cronograma reinicia o planejamento a partir da data de migração, sem carregar falsos atrasos do cronograma antigo e sem excluir sessões, revisões, simulados ou histórico. Faltas ocorridas após essa data são redistribuídas automaticamente.

## Registro e acompanhamento
- Registro de assunto, minutos, material utilizado, quantidade de questões, acertos, dificuldade e observações.
- Indicadores de tempo, questões, acertos e desempenho por matéria.
- Revisões automáticas em 7, 15, 30 e 90 dias; uma revisão adicional de 24 horas pode ser criada conforme a avaliação da sessão.
- O cronômetro de 90 minutos preenche o campo de tempo estudado conforme o uso; o campo também pode ser ajustado manualmente.
- Registro de simulados e histórico de atividades.
- Backup manual em JSON para exportação e restauração.

## Escopo
- Não inclui Professor Virtual, chat de IA, integração paga com API ou banco próprio de questões.
- O estudante utiliza Estratégia e QConcursos para materiais e questões e registra os resultados no aplicativo.
- A adaptação de assuntos é baseada nas sessões e avaliações que o próprio estudante registra; não substitui uma análise pedagógica humana.

## Estrutura e Supabase
- `index.html`: aplicação web, autenticação Supabase e sincronização.
- `supabase/policies.sql`: políticas RLS de leitura, inserção e exclusão por usuário. A política UPDATE existente também deve restringir USING e WITH CHECK a `auth.uid() = usuario_id`.
- Tabela: `public.dados_app`, com `usuario_id`, `dados` e `atualizado_em`.
- Nunca coloque a chave `service_role` no navegador; somente a chave publicável pode ficar no frontend.

## Validação antes de produção

A sintaxe JavaScript e os cenários isolados do rodízio e da soma de sessões foram verificados na branch de reconstrução. A persistência real depende de validação autenticada com a conta Supabase do usuário.
1. Entrar com uma conta autenticada e conferir o status de sincronização.
2. Registrar uma sessão parcial, atualizar a página e confirmar que o registro permanece.
3. Sair e entrar novamente; conferir histórico, revisões e cronograma.
4. Abrir a conta em outro dispositivo/navegador e conferir os mesmos dados.
5. Conferir o ciclo diário e a redistribuição automática de pendências.
