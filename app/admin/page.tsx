"use client"

import { useEffect, useState } from "react"
import { Loader } from "lucide-react"

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalLeads: 0,
    totalDiagnostics: 0,
    avgScore: 0,
    totalOpportunityCost: 0,
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchStats()
  }, [])

  async function fetchStats() {
    try {
      const response = await fetch("/api/admin/stats")
      if (response.ok) {
        const data = await response.json()
        setStats(data)
      }
    } catch (error) {
      console.error("Erro ao buscar stats:", error)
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
      <h1 className="text-4xl font-bold mb-8 text-amber-400">Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
          <div className="text-slate-400 text-sm font-semibold uppercase mb-2">
            Total de Leads
          </div>
          <div className="text-3xl font-bold text-amber-400">
            {stats.totalLeads}
          </div>
        </div>

        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
          <div className="text-slate-400 text-sm font-semibold uppercase mb-2">
            Diagnósticos
          </div>
          <div className="text-3xl font-bold text-amber-400">
            {stats.totalDiagnostics}
          </div>
        </div>

        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
          <div className="text-slate-400 text-sm font-semibold uppercase mb-2">
            Score Médio
          </div>
          <div className="text-3xl font-bold text-amber-400">
            {stats.avgScore.toFixed(0)}/100
          </div>
        </div>

        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
          <div className="text-slate-400 text-sm font-semibold uppercase mb-2">
            Oportunidade Total
          </div>
          <div className="text-3xl font-bold text-amber-400">
            R$ {(stats.totalOpportunityCost / 1000000).toFixed(1)}M
          </div>
        </div>
      </div>

      <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
        <h2 className="text-xl font-semibold mb-4 text-amber-400">
          Próximos Passos
        </h2>
        <ul className="space-y-2 text-slate-300">
          <li>✓ Database conectado</li>
          <li>✓ Leads sendo salvos</li>
          <li>✓ Diagnósticos persistidos</li>
          <li>→ Próximo: Email automático ao cliente</li>
          <li>→ Depois: Notificações em tempo real</li>
        </ul>
      </div>
    </div>
  )
}
