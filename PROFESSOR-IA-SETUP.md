# Professor virtual IA — configuração necessária

O aplicativo já contém a tela de conversa e chama a Edge Function `professor`. A função mantém a chave da OpenAI no servidor, nunca no navegador.

## Publicar a função no projeto Supabase

No computador, dentro da pasta do repositório, instale/abra o Supabase CLI e execute:

```bash
supabase login
supabase link --project-ref rxkqbhicqgyxmqqhlmsl
supabase secrets set OPENAI_API_KEY=sua_chave_da_openai
supabase secrets set OPENAI_MODEL=gpt-6-luna
supabase functions deploy professor
```

A chave da OpenAI deve ser criada na plataforma da API e mantida somente como secret no Supabase. **Não coloque essa chave no index.html, GitHub, Vercel ou em mensagens.**

A chamada usa a Responses API oficial: https://platform.openai.com/docs/api-reference/responses

## Custo

O uso da API é cobrado separadamente do ChatGPT e depende do modelo e da quantidade de tokens. Configure limites de uso e acompanhe o painel de faturamento da OpenAI antes de usar regularmente.

## Login persistente

O cliente Supabase está configurado explicitamente para persistir a sessão e renovar tokens. Para manter o login, abra sempre o mesmo endereço fixo de produção. URLs de preview diferentes da Vercel podem ter sessões/cookies separados. O usuário ainda poderá sair pelo botão "Sair da conta".
