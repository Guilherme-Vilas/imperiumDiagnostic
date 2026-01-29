import { auth } from "@clerk/nextjs/server"
import { prisma } from "@/lib/prisma"
import { NextResponse } from "next/server"

export async function GET(request: Request) {
  const auth_result = await auth()
  const { userId } = auth_result

  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  try {
    const [totalLeads, leadsWithDiagnosis] = await Promise.all([
      prisma.lead.count(),
      prisma.lead.findMany({
        where: { aiDiagnosis: { not: undefined } },
        select: { aiDiagnosis: true },
      }),
    ])

    const avgScore =
      leadsWithDiagnosis.length > 0
        ? leadsWithDiagnosis.reduce((sum, d) => {
            const diagnosis = d.aiDiagnosis as any
            return sum + (diagnosis?.pain_score || 0)
          }, 0) / leadsWithDiagnosis.length
        : 0

    const totalOpportunityCost =
      leadsWithDiagnosis.reduce((sum, d) => {
        const diagnosis = d.aiDiagnosis as any
        return sum + (diagnosis?.opportunity_cost || 0)
      }, 0) || 0

    return NextResponse.json({
      totalLeads,
      totalDiagnosis: leadsWithDiagnosis.length,
      avgScore,
      totalOpportunityCost,
    })
  } catch (error) {
    console.error("Error fetching stats:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
