"use client"

import { useEffect, useState } from "react"
import { Loader, TrendingUp } from "lucide-react"

export default function AnalyticsPage() {
  const [data, setData] = useState({
    conversionRate: 0,
    avgScore: 0,
    totalRevenue: 0,
    topIndustries: [] as any[],
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchAnalytics()
  }, [])

  async function fetchAnalytics() {
    try {
      const response = await fetch("/api/admin/stats")
      if (response.ok) {
        const stats = await response.json()
        setData({
          conversionRate: 0, // será calculado quando houver dados históricos
          avgScore: stats.avgScore,
          totalRevenue: stats.totalOpportunityCost,
          topIndustries: [],
        })
      }
    } catch (error) {
      console.error("Erro:", error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <Loader className="animate-spin w-8 h-8 text-amber-400" />
      </div>
    )
  }

  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold mb-8 text-amber-400">Analytics</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-slate-400 text-sm mb-2">Taxa de Conversão</div>
              <div className="text-3xl font-bold text-amber-400">
                {data.conversionRate}%
              </div>
            </div>
            <TrendingUp className="w-8 h-8 text-green-400" />
          </div>
        </div>

        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-slate-400 text-sm mb-2">Score Médio</div>
              <div className="text-3xl font-bold text-amber-400">
                {data.avgScore.toFixed(1)}
              </div>
            </div>
            <TrendingUp className="w-8 h-8 text-green-400" />
          </div>
        </div>

        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-slate-400 text-sm mb-2">Receita Potencial</div>
              <div className="text-3xl font-bold text-amber-400">
                R$ {(data.totalRevenue / 1000000).toFixed(1)}M
              </div>
            </div>
            <TrendingUp className="w-8 h-8 text-green-400" />
          </div>
        </div>
      </div>
    </div>
  )
}
