import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { logInteraction } from "@/lib/audit"

interface AnalysisResult {
  finance_leak: number
  hours_wasted: number
  efficiency_score: number
  critical_insight: string
  recommended_automations: string[]
  total_opportunity_cost?: number
  prompt_tokens?: number
  completion_tokens?: number
  total_cost?: number
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { leadId, analysis } = body

    const lead = await prisma.lead.findUnique({
      where: { id: leadId },
    })

    if (!lead) {
      return NextResponse.json(
        { error: "Lead não encontrado" },
        { status: 404 }
      )
    }

    // Update lead with the new diagnosis
    const updated = await prisma.lead.update({
      where: { id: leadId },
      data: {
        aiDiagnosis: analysis,
      },
    })

    await logInteraction({
      leadId,
      type: "diagnostic_created",
      description: "Diagnóstico gerado pela IA",
      metadata: {
        score: analysis.efficiency_score,
      },
    })

    return NextResponse.json(
      {
        success: true,
        leadId,
        diagnosis: analysis,
      },
      { status: 201 }
    )
  } catch (error) {
    console.error("Erro ao atualizar diagnóstico:", error)
    return NextResponse.json(
      { error: "Erro ao salvar diagnóstico" },
      { status: 500 }
    )
  }
}
