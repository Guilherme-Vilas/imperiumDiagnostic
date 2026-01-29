import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { auth } from "@clerk/nextjs/server"
import { diagnosticSchema, type DiagnosticFormData } from "@/lib/schema"
import { logAction } from "@/lib/audit"
import OpenAI from "openai"

// Sistema de prompt "Matemática Cruel" para diagnóstico
const CRUEL_MATH_SYSTEM = `Você é um analista financeiro brutal e direto. Baseado nos dados do negócio, calcule:
1. finance_leak: Quanto dinheiro está sendo perdido mensalmente (em %)
2. hours_wasted: Quantas horas por semana estão sendo desperdiçadas em processos manuais
3. opportunity_cost: Quanto poderia ser ganho se o problema fosse resolvido
4. pain_score: De 0-10, qual é a severidade do problema
5. recommendation: Ação imediata recomendada

Seja BRUTAL na análise. Não suavize números. Use a seguinte fórmula:
- finance_leak = (manualHoursPerDay * 20 * averageTicket / 100) * (1 - automationLevel/100)
- hours_wasted = manualHoursPerDay * 5 * (1 - automationLevel/100)

Retorne APENAS JSON válido.`

async function generateAIDiagnosis(data: DiagnosticFormData): Promise<any> {
  try {
    const openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    })

    const systemMessage = CRUEL_MATH_SYSTEM

    const userMessage = `
    Análise de Negócio:
    - Empresa: ${data.companyName}
    - Nicho: ${data.niche}
    - Revenue: ${data.revenueRange}
    - Team: ${data.teamSize} pessoas
    - Leads/mês: ${data.monthlyLeads}
    - Resposta média: ${data.responseTime}
    - Gargalos: ${data.bottlenecks}
    - Horas manuais/dia: ${data.manualHoursPerDay}
    - Nível automação: ${data.automationLevel}%
    - Ticket médio: ${data.averageTicket}
    - Dor principal: ${data.mainChallenge}
    
    Gere diagnóstico brutal com números exatos.
    `

    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        { role: "system", content: systemMessage },
        { role: "user", content: userMessage },
      ],
      response_format: { type: "json_object" },
      temperature: 0.2, // Baixa temperatura para saídas determinísticas
      max_tokens: 1000,
    })

    const content = response.choices[0]?.message?.content || "{}"
    return JSON.parse(content)
  } catch (error) {
    console.error("Erro ao gerar diagnóstico de IA:", error)
    return {
      finance_leak: 0,
      hours_wasted: 0,
      opportunity_cost: 0,
      pain_score: 0,
      recommendation: "Erro ao gerar diagnóstico",
    }
  }
}

export async function POST(request: NextRequest) {
  try {
    const body: DiagnosticFormData = await request.json()

    // Validar schema
    const validated = diagnosticSchema.safeParse(body)
    if (!validated.success) {
      return NextResponse.json(
        { error: "Dados inválidos", details: validated.error },
        { status: 400 }
      )
    }

    // Gerar diagnóstico de IA
    const aiDiagnosis = await generateAIDiagnosis(body)

    // Upsert lead (atualizar se existe, criar se não)
    const lead = await prisma.lead.upsert({
      where: { email: body.email },
      update: {
        company: body.companyName,
        industry: body.niche,
        whatsapp: body.whatsapp,
        revenueRange: body.revenueRange,
        teamSize: body.teamSize.toString(),
        monthlyLeads: body.monthlyLeads,
        responseTime: body.responseTime,
        bottlenecks: body.bottlenecks.join(", "),
        manualHoursPerDay: body.manualHoursPerDay,
        automationLevel: body.automationLevel,
        averageTicket: body.averageTicket.toString(),
        canDoubleWithoutHiring: body.canDoubleWithoutHiring,
        absenceImpact: body.absenceImpact,
        mainChallenge: body.mainChallenge,
        currentProcess: body.currentProcess,
        aiDiagnosis: aiDiagnosis,
        updatedAt: new Date(),
      },
      create: {
        email: body.email,
        name: body.companyName,
        company: body.companyName,
        industry: body.niche,
        whatsapp: body.whatsapp,
        revenueRange: body.revenueRange,
        teamSize: body.teamSize.toString(),
        monthlyLeads: body.monthlyLeads,
        responseTime: body.responseTime,
        bottlenecks: body.bottlenecks.join(", "),
        manualHoursPerDay: body.manualHoursPerDay,
        automationLevel: body.automationLevel,
        averageTicket: body.averageTicket.toString(),
        canDoubleWithoutHiring: body.canDoubleWithoutHiring,
        absenceImpact: body.absenceImpact,
        mainChallenge: body.mainChallenge,
        currentProcess: body.currentProcess,
        aiDiagnosis: aiDiagnosis,
        status: "new",
        createdByUserId: process.env.NEXT_PUBLIC_ADMIN_ID || "system",
      },
    })

    // Log auditoria
    await logAction({
      action: lead.id ? "update" : "create",
      resource: "lead",
      resourceId: lead.id,
    })

    return NextResponse.json(
      {
        success: true,
        leadId: lead.id,
        isNew: !lead.id,
        diagnosis: aiDiagnosis,
        message: "Lead processado com sucesso",
      },
      { status: 201 }
    )
  } catch (error) {
    console.error("Erro ao criar/atualizar lead:", error)
    return NextResponse.json(
      { error: "Erro ao processar formulário" },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  try {
    const auth_result = await auth()
    const { userId } = auth_result
    if (!userId) {
      return NextResponse.json(
        { error: "Não autorizado" },
        { status: 401 }
      )
    }

    const user = await prisma.user.findUnique({
      where: { clerkId: userId },
    })

    if (!user) {
      return NextResponse.json(
        { error: "Usuário não encontrado" },
        { status: 404 }
      )
    }

    const { searchParams } = new URL(request.url)
    const status = searchParams.get("status") || "all"
    const page = parseInt(searchParams.get("page") || "1")
    const limit = parseInt(searchParams.get("limit") || "20")
    const search = searchParams.get("search") || ""
    const skip = (page - 1) * limit

    const where: any = {}

    if (status !== "all") {
      where.status = status
    }

    if (search) {
      where.OR = [
        { company: { contains: search, mode: "insensitive" } },
        { email: { contains: search, mode: "insensitive" } },
        { industry: { contains: search, mode: "insensitive" } },
      ]
    }

    const [leads, total] = await Promise.all([
      prisma.lead.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: "desc" },
      }),
      prisma.lead.count({ where }),
    ])

    await logAction({
      action: "read",
      resource: "lead",
      resourceId: "all",
    })

    return NextResponse.json({
      success: true,
      data: leads,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    })

  } catch (error) {
    console.error("Erro ao buscar leads:", error)
    return NextResponse.json(
      { error: "Erro ao buscar leads" },
      { status: 500 }
    )
  }
}
