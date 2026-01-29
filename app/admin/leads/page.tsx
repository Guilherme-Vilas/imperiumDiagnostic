"use client"

import { useEffect, useState } from "react"
import { Loader, Search } from "lucide-react"
import { Input } from "@/components/ui/input"

interface Lead {
  id: string
  companyName: string
  email: string
  status: string
  createdAt: string
  diagnostics: any[]
}

export default function LeadsPage() {
  const [leads, setLeads] = useState<Lead[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState("")
  const [page, setPage] = useState(1)

  useEffect(() => {
    fetchLeads()
  }, [search, page])

  async function fetchLeads() {
    setLoading(true)
    try {
      const params = new URLSearchParams({
        search,
        page: String(page),
        limit: "10",
      })
      const response = await fetch(`/api/leads?${params}`)
      if (response.ok) {
        const data = await response.json()
        setLeads(data.data)
      }
    } catch (error) {
      console.error("Erro ao buscar leads:", error)
    } finally {
      setLoading(false)
    }
  }

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      new: "bg-blue-500/20 text-blue-300",
      qualified: "bg-green-500/20 text-green-300",
      lost: "bg-red-500/20 text-red-300",
      converted: "bg-purple-500/20 text-purple-300",
    }
    return colors[status] || colors.new
  }

  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold mb-8 text-amber-400">Leads</h1>

      <div className="mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
          <Input
            placeholder="Buscar empresa, email..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value)
              setPage(1)
            }}
            className="pl-10 bg-slate-800 border-slate-700 text-white"
          />
        </div>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-12">
          <Loader className="animate-spin w-8 h-8 text-amber-400" />
        </div>
      ) : (
        <div className="bg-slate-800 rounded-lg border border-slate-700 overflow-hidden">
          <table className="w-full">
            <thead className="bg-slate-900 border-b border-slate-700">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold text-amber-400">
                  Empresa
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-amber-400">
                  Email
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-amber-400">
                  Status
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-amber-400">
                  Data
                </th>
              </tr>
            </thead>
            <tbody>
              {leads.map((lead) => (
                <tr
                  key={lead.id}
                  className="border-b border-slate-700 hover:bg-slate-700/50"
                >
                  <td className="px-6 py-4">{lead.companyName}</td>
                  <td className="px-6 py-4 text-slate-400">{lead.email}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(
                        lead.status
                      )}`}
                    >
                      {lead.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-slate-400 text-sm">
                    {new Date(lead.createdAt).toLocaleDateString("pt-BR")}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
