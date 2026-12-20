// Supabase Edge Function: professor
// Requer o secret OPENAI_API_KEY no projeto Supabase.
// O gateway do Supabase valida o JWT antes de executar a função (verify_jwt=true).

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return new Response(JSON.stringify({ error: "Método não permitido." }), { status: 405, headers: { ...corsHeaders, "Content-Type": "application/json" } });

  try {
    const apiKey = Deno.env.get("OPENAI_API_KEY");
    if (!apiKey) return new Response(JSON.stringify({ error: "O secret OPENAI_API_KEY não foi configurado no Supabase." }), { status: 503, headers: { ...corsHeaders, "Content-Type": "application/json" } });

    const auth = req.headers.get("Authorization");
    const supabaseUrl = Deno.env.get("SUPABASE_URL");
    const anonKey = Deno.env.get("SUPABASE_ANON_KEY");
    if (!auth || !supabaseUrl || !anonKey) return new Response(JSON.stringify({ error: "Sessão autenticada não identificada." }), { status: 401, headers: { ...corsHeaders, "Content-Type": "application/json" } });

    // Confirma que a chamada pertence a um usuário autenticado.
    const userCheck = await fetch(`${supabaseUrl}/auth/v1/user`, { headers: { Authorization: auth, apikey: anonKey } });
    if (!userCheck.ok) return new Response(JSON.stringify({ error: "Faça login novamente para usar o professor." }), { status: 401, headers: { ...corsHeaders, "Content-Type": "application/json" } });

    const body = await req.json();
    const message = String(body.message || "").trim().slice(0, 6000);
    if (!message) return new Response(JSON.stringify({ error: "Escreva sua dúvida ou pedido." }), { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } });

    const context = JSON.stringify(body.studyContext || {}).slice(0, 12000);
    const history = Array.isArray(body.history) ? body.history.slice(-10).map((m: any) => ({
      role: m.role === "assistant" ? "assistant" : "user",
      content: String(m.content || "").slice(0, 4000),
    })) : [];

    const instructions = `Você é o Professor Virtual da Central de Preparação Policial de um concurseiro brasileiro.
Prioridade dos concursos: Polícia Penal de Mato Grosso do Sul (principal), Polícia Militar de Mato Grosso do Sul (secundária) e Polícia Rodoviária Federal (secundária).
Sua função é ensinar de forma clara, progressiva e didática; explicar do básico ao avançado; usar exemplos de concursos policiais; corrigir raciocínios; propor pequenas perguntas de fixação; e orientar revisões.
Use o histórico de desempenho fornecido para identificar dificuldades, sem inventar resultados. Se faltarem dados, diga isso e peça que o aluno registre questões e acertos no aplicativo.
Quando o aluno pedir uma aula, organize em: objetivo, explicação, exemplo prático, atenção às pegadinhas, resumo e 3 perguntas de fixação.
Quando o aluno apresentar erro, explique por que está errado e como raciocinar corretamente.
Não afirme que uma questão foi cobrada em prova se não houver fonte. Diferencie lei vigente, interpretação e hipótese didática. Para legislação, alerte que o texto vigente e o edital oficial devem ser conferidos.
Seja direto, encorajador e evite textões desnecessários, mas aprofunde quando o aluno pedir.
Dados atuais de estudo do aluno (JSON): ${context}`;

    const model = Deno.env.get("OPENAI_MODEL") || "gpt-6-luna";
    const input = [
      { role: "system", content: instructions },
      ...history,
      { role: "user", content: message },
    ];
    const ai = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
      body: JSON.stringify({ model, input, max_output_tokens: 1400 }),
    });
    const result = await ai.json();
    if (!ai.ok) {
      const detail = result?.error?.message || "Falha ao consultar a IA.";
      return new Response(JSON.stringify({ error: detail }), { status: 502, headers: { ...corsHeaders, "Content-Type": "application/json" } });
    }
    const answer = (result.output || []).flatMap((item: any) => item.content || []).filter((part: any) => part.type === "output_text").map((part: any) => part.text).join("\n").trim();
    if (!answer) return new Response(JSON.stringify({ error: "A IA não retornou texto nesta tentativa." }), { status: 502, headers: { ...corsHeaders, "Content-Type": "application/json" } });
    return new Response(JSON.stringify({ answer }), { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } });
  } catch (error) {
    return new Response(JSON.stringify({ error: error instanceof Error ? error.message : "Erro interno." }), { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } });
  }
});
