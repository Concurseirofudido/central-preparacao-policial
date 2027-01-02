# Mentor Policial — PPMS e PMMS

Aplicação web para organizar a preparação para Polícia Penal MS (PPMS) e Polícia Militar MS (PMMS). Não utiliza IA generativa nem API paga.

## O que o mentor faz
- Login individual por e-mail e senha via Supabase Auth.
- Sincronização dos dados da conta na nuvem, com isolamento por usuário (RLS).
- Missão diária com duas matérias: Português de segunda a sexta junto de uma matéria em rodízio; sábado e domingo com duas matérias complementares, sem Português fixo.
- Conteúdo de PPMS e PMMS, sem trilha de PRF.
- Registro de sessões com assunto, tempo real (manual ou cronômetro), questões, acertos, dificuldade, material e observações.
- O estudo não exige meta fixa de minutos: a matéria fica registrada como concluída quando há uma sessão salva.
- Desempenho por assunto: o motor identifica tópicos com taxa abaixo de 80% (a partir de cinco questões) ou dificuldade declarada e prioriza esses tópicos no retorno do ciclo.
- Revisões espaçadas em 24 horas, 7, 15, 30, 60 e 90 dias. Quando o resultado fica abaixo de 60%, inclui reforço antecipado em 3 dias.
- Histórico, simulados, painel de desempenho e backup JSON.

## Lógica adaptativa
- Abaixo de 60%: reforço antecipado e retorno prioritário ao tópico.
- De 60% a 79%: reforço e nova aferição.
- 80% ou mais: avançar para o próximo tópico, mantendo revisões espaçadas.
- Tópicos com dificuldade marcada como alta/dúvida recebem prioridade, mesmo antes de atingir cinco questões.
- Faltas e sessões não registradas não são contadas como estudo concluído.

## Supabase
O frontend usa somente a chave publicável (anon/publishable). Nunca inserir a chave `service_role` no navegador.
A tabela `public.dados_app` guarda um JSON por usuário autenticado. Execute `supabase/policies.sql` no SQL Editor do projeto para criar/ajustar tabela e políticas RLS.

## Publicação e validação
A branch `rebuild/mentor-adaptativo-2027` é uma versão de reconstrução/preview; a branch `main` não foi alterada.
Antes de produção, testar cadastro/login, sessão, atualização da página, saída/entrada, sincronização em outro dispositivo, revisões e isolamento de contas.
