"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts"
import { Calendar, Download } from "lucide-react"
import { DiagnosticFormData } from "@/lib/schema"
import { generateDiagnosticPDF } from "@/lib/generate-pdf"

interface AnalysisResult {
  finance_leak: number
  hours_wasted: number
  efficiency_score: number
  critical_insight: string
  recommended_automations: string[]
}

interface ResultsDashboardProps {
  formData: DiagnosticFormData
  analysis: AnalysisResult
}

export function ResultsDashboard({ formData, analysis }: ResultsDashboardProps) {
  const totalLoss = analysis.finance_leak + analysis.hours_wasted
  const potentialSavings = totalLoss * 0.7 // Estimativa de 70% de recuperação com IA

  const chartData = [
    {
      name: "Custo Atual",
      value: totalLoss,
      color: "#c9a961", // Dourado luxuoso
    },
    {
      name: "Com IA Aplicada",
      value: totalLoss - potentialSavings,
      color: "#666666", // Cinza elegante mais escuro
    },
  ]

  const getCalComUrl = () => {
    const baseUrl = process.env.NEXT_PUBLIC_CAL_COM_URL || "https://agenda.imperiumia.com.br/diagnostico-ia/callanalise"
    const params = new URLSearchParams({
      name: formData.companyName,
      email: formData.email,
    })
    params.append("company", formData.companyName)
    params.append("niche", formData.niche)
    return `${baseUrl}?${params.toString()}`
  }

  const downloadDiagnostic = () => {
    const mapRevenueRange = (range: string) => {
      const map: Record<string, string> = {
        "ate-50k": "Até R$ 50k",
        "50k-200k": "R$ 50k - R$ 200k",
        "200k-500k": "R$ 200k - R$ 500k",
        "500k-plus": "R$ 500k+",
      }
      return map[range] || range
    }

    const mapResponseTime = (time: string) => {
      const map: Record<string, string> = {
        "<5min": "Menos de 5 minutos",
        "5-30min": "5 a 30 minutos",
        "1h-4h": "1h a 4h",
        "4h-plus": "4h+",
        "dia-seguinte": "Dia seguinte",
      }
      return map[time] || time
    }

    const mapAutomationLevel = (level: string) => {
      const map: Record<string, string> = {
        zero: "Zero automação",
        planilhas: "Planilhas isoladas",
        sistemas: "Alguns sistemas",
        ia: "IA aplicada",
      }
      return map[level] || level
    }

    const diagnosticData = {
      empresa: {
        nome: formData.companyName,
        niche: formData.niche,
        email: formData.email,
        whatsapp: formData.whatsapp,
        faturamento: mapRevenueRange(formData.revenueRange),
        tamanhoTime: formData.teamSize,
      },
      comercial: {
        leadsMensais: formData.monthlyLeads,
        tempoResposta: mapResponseTime(formData.responseTime),
        gargalos: formData.bottlenecks,
      },
      operacao: {
        horasManuaisPorDia: formData.manualHoursPerDay,
        nivelAutomacao: mapAutomationLevel(formData.automationLevel),
        ticketMedio: formData.averageTicket,
      },
      escalabilidade: {
        podeDobrarSemContratar: formData.canDoubleWithoutHiring,
        impactoAusencia: formData.absenceImpact,
      },
      analise: {
        vazamentoFinanceiro: analysis.finance_leak,
        desperdicioTempo: analysis.hours_wasted,
        prejuizoTotal: totalLoss,
        economiaPotencial: potentialSavings,
        scoreSobrevivencia: analysis.efficiency_score,
        insightCritico: analysis.critical_insight,
        automacoesRecomendadas: analysis.recommended_automations,
      },
      dataGeracao: new Date().toISOString(),
    }

    generateDiagnosticPDF(diagnosticData, formData.companyName)
  }

  return (
    <div className="w-full max-w-5xl mx-auto space-y-16">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <Card>
          <CardContent className="pt-12 pb-12">
            <div className="text-center space-y-6">
              <div className="divider-luxury w-20 mx-auto"></div>
              <p className="text-xs font-light text-[#888888] tracking-widest uppercase">
                Seu Prejuízo Anual Estimado
              </p>
              <div className="text-6xl md:text-7xl font-normal text-gold-luxury tracking-wide">
                R$ {totalLoss.toLocaleString("pt-BR", { minimumFractionDigits: 0, maximumFractionDigits: 0 })}
              </div>
              <div className="divider-luxury w-20 mx-auto"></div>
              <p className="text-sm font-light text-[#888888] tracking-wide mt-8">
                Este é o custo da ineficiência operacional
              </p>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="text-xl font-normal text-gold-luxury">
                Vazamento Financeiro
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-normal text-gold-luxury mb-4">
                R$ {analysis.finance_leak.toLocaleString("pt-BR", { minimumFractionDigits: 0, maximumFractionDigits: 0 })}
              </div>
              <p className="text-xs font-light text-[#888888] tracking-wide leading-relaxed">
                Perda anual por leads não convertidos
              </p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="text-xl font-normal text-gold-luxury">
                Desperdício de Tempo
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-normal text-gold-luxury mb-4">
                R$ {analysis.hours_wasted.toLocaleString("pt-BR", { minimumFractionDigits: 0, maximumFractionDigits: 0 })}
              </div>
              <p className="text-xs font-light text-[#888888] tracking-wide leading-relaxed">
                Custo anual de horas manuais
              </p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="text-xl font-normal text-gold-luxury">
                Score de Sobrevivência
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-normal text-gold-luxury mb-4">
                {analysis.efficiency_score}/100
              </div>
              <p className="text-xs font-light text-[#888888] tracking-wide leading-relaxed">
                Escalabilidade do modelo atual
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.6 }}
      >
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl font-normal text-gold-luxury">
              Comparativo: Custo Atual vs. Com IA Aplicada
            </CardTitle>
            <CardDescription className="text-xs font-light text-[#888888] tracking-wide mt-2">
              Potencial de economia anual estimado
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="mt-8">
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.05)" />
                  <XAxis 
                    dataKey="name" 
                    stroke="#888888"
                    tick={{ fill: "#888888", fontSize: 12, fontFamily: "Inter", fontWeight: 300 }}
                  />
                  <YAxis 
                    stroke="#888888"
                    tick={{ fill: "#888888", fontSize: 12, fontFamily: "Inter", fontWeight: 300 }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "rgba(10, 10, 10, 0.95)",
                      border: "1px solid rgba(201, 169, 97, 0.3)",
                      borderRadius: "4px",
                      color: "#f5f5f5",
                      fontFamily: "Inter",
                      fontSize: "12px",
                    }}
                    formatter={(value: number) =>
                      `R$ ${value.toLocaleString("pt-BR", { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`
                    }
                  />
                  <Bar dataKey="value" radius={[0, 0, 0, 0]}>
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-12 text-center">
              <div className="divider-luxury w-24 mx-auto mb-6"></div>
              <div className="text-3xl font-normal text-gold-luxury tracking-wide">
                Economia Potencial
              </div>
              <div className="text-5xl font-normal text-gold-luxury tracking-wide mt-4">
                R$ {potentialSavings.toLocaleString("pt-BR", { minimumFractionDigits: 0, maximumFractionDigits: 0 })}
              </div>
              <div className="divider-luxury w-24 mx-auto mt-6"></div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.6 }}
      >
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl font-normal text-gold-luxury">
              Insight Crítico
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="divider-luxury w-16 mb-8"></div>
            <p className="text-base font-light text-[#b0b0b0] leading-relaxed tracking-wide">
              {analysis.critical_insight}
            </p>
          </CardContent>
        </Card>
      </motion.div>

      {analysis.recommended_automations && analysis.recommended_automations.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.6 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl font-normal text-gold-luxury">
                Automações Prioritárias Recomendadas
              </CardTitle>
              <CardDescription className="text-xs font-light text-[#888888] tracking-wide mt-2">
                Baseado nos gargalos identificados no seu diagnóstico
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="divider-luxury w-16 mb-8"></div>
              <ul className="space-y-6">
                {analysis.recommended_automations.map((automation, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-4"
                  >
                    <span className="text-gold-luxury font-normal text-lg mt-1">
                      {String(index + 1).padStart(2, "0")}.
                    </span>
                    <span className="flex-1 text-sm font-light text-[#b0b0b0] leading-relaxed tracking-wide">
                      {automation}
                    </span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </motion.div>
      )}

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.6 }}
        className="text-center"
      >
        <Card>
          <CardContent className="pt-12 pb-12">
            <div className="space-y-8">
              <div className="divider-luxury w-24 mx-auto"></div>
              <h2 className="text-3xl md:text-4xl font-normal text-gold-luxury tracking-wide leading-tight">
                Pronto para Recuperar
              </h2>
              <div className="text-5xl md:text-6xl font-normal text-gold-luxury tracking-wide">
                R$ {potentialSavings.toLocaleString("pt-BR", { minimumFractionDigits: 0, maximumFractionDigits: 0 })}/ano?
              </div>
              <div className="divider-luxury w-24 mx-auto"></div>
              <p className="text-sm font-light text-[#888888] tracking-wide max-w-xl mx-auto leading-relaxed mt-8">
                Agende uma consultoria estratégica e receba um plano de recuperação operacional personalizado
              </p>
              <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Button
                  variant="outline"
                  size="lg"
                  onClick={downloadDiagnostic}
                >
                  <Download className="mr-3 h-4 w-4" />
                  Baixar Diagnóstico
                </Button>
                <Button
                  size="lg"
                  onClick={() => window.open(getCalComUrl(), "_blank")}
                >
                  <Calendar className="mr-3 h-4 w-4" />
                  Solicitar Plano de Recuperação Operacional
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}
