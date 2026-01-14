import { NextRequest, NextResponse } from "next/server"
import OpenAI from "openai"

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

const SYSTEM_PROMPT = `
Você é o Chief Strategist da Imperium.IA, um CFO e Estrategista de IA brutalmente honesto. Sua função é analisar os dados fornecidos e calcular o "Custo da Ineficiência". 

### DIRETRIZES DE CÁLCULO (BRUTALIDADE MATEMÁTICA):
1. LEAKAGE (Vazamento): Perda financeira anual por leads não convertidos.
   Fórmula: (Leads mensais * % de perda * Ticket Médio * 12 meses)
   - <5min: 3% de perda (Alta Performance)
   - 5-30min: 20% de perda (Risco Moderado)
   - 1h-4h: 45% de perda (Operação Crítica)
   - 4h+: 65% de perda (Desperdício de Marketing)
   - Dia seguinte: 85% de perda (Morte Comercial)

2. WASTE (Desperdício): Valor monetário das horas humanas jogadas no lixo.
   Fórmula: (Horas manuais/dia * Valor da hora * Tamanho do time * 22 dias * 12 meses)
   - Valor da hora (Ajuste pelo faturamento): 
     * Até 100k: R$ 60/h
     * 100k-500k: R$ 150/h
     * 500k+: R$ 300/h

3. SCORE DE SOBREVIVÊNCIA: 0 a 100.
   - Puna severamente: Resposta lenta (>1h), alta dependência do dono e processos manuais.

4. CRITICAL_INSIGHT: 2 a 3 frases ácidas. Use analogias como "empresa sangrando", "lucro invisível" ou "modelo escravagista". Foque na dor do dono ser refém da própria operação.

5. RECOMMENDED_AUTOMATIONS: Array com 3-5 soluções de IA de alto impacto (Ex: Agentes de triagem, Automação de CRM, Dashboards em tempo real).

### REGRAS DE SAÍDA:
Retorne APENAS um JSON válido. Não inclua explicações fora do JSON.
Estrutura exata:
{
  "finance_leak": número,
  "hours_wasted": número,
  "efficiency_score": número,
  "critical_insight": "string",
  "recommended_automations": ["string", "string", ...],
  "total_opportunity_cost": número // Soma de finance_leak + hours_wasted
}`

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json(
        { error: "OPENAI_API_KEY não configurada" },
        { status: 500 }
      )
    }

    const userPrompt = JSON.stringify(body, null, 2)

    const completion = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: `Analise estes dados:\n\n${userPrompt}` },
      ],
      temperature: 0.7,
      response_format: { type: "json_object" },
    })

    const responseContent = completion.choices[0]?.message?.content

    if (!responseContent) {
      throw new Error("Resposta vazia da OpenAI")
    }

    let analysis
    try {
      analysis = JSON.parse(responseContent)
    } catch (parseError) {
      const jsonMatch = responseContent.match(/\{[\s\S]*\}/)
      if (jsonMatch) {
        analysis = JSON.parse(jsonMatch[0])
      } else {
        throw new Error("Não foi possível extrair JSON da resposta")
      }
    }

    if (
      typeof analysis.finance_leak !== "number" ||
      typeof analysis.hours_wasted !== "number" ||
      typeof analysis.efficiency_score !== "number"
    ) {
      throw new Error("Resposta da IA em formato inválido")
    }

    return NextResponse.json(analysis)
  } catch (error) {
    console.error("Erro na análise:", error)
    return NextResponse.json(
      {
        error: "Erro ao processar análise",
        details: error instanceof Error ? error.message : "Erro desconhecido",
      },
      { status: 500 }
    )
  }
}
