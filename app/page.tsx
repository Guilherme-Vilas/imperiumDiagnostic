"use client"

import { useState } from "react"
import Image from "next/image"
import { DiagnosticForm } from "@/components/diagnostic-form"
import { ResultsDashboard } from "@/components/results-dashboard"
import { DiagnosticFormData } from "@/lib/schema"
import { Loader2 } from "lucide-react"

interface AnalysisResult {
  finance_leak: number
  hours_wasted: number
  efficiency_score: number
  critical_insight: string
  recommended_automations: string[]
}

export default function Home() {
  const [formData, setFormData] = useState<DiagnosticFormData | null>(null)
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleFormComplete = async (data: DiagnosticFormData) => {
    setIsAnalyzing(true)
    setError(null)

    try {
      // NOVO: Salvar lead primeiro
      const leadResponse = await fetch("/api/leads", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      })

      const leadData = await leadResponse.json()
      if (!leadResponse.ok) throw new Error(leadData.error)

      const leadId = leadData.leadId

      // Depois fazer análise
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || "Erro ao processar análise")
      }

      const result = await response.json()
      
      // Salvar diagnóstico
      const diagnosticResponse = await fetch("/api/diagnostics", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ leadId, analysis: result }),
      })

      const diagnosticData = await diagnosticResponse.json()
      if (!diagnosticResponse.ok) throw new Error(diagnosticData.error)

      const diagnosticId = diagnosticData.diagnosticId

      setFormData(data)
      setAnalysis(result)

      try {
        await fetch("/api/send-diagnostic", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            formData: data,
            analysis: result,
            leadId,
            diagnosticId,
          }),
        })
      } catch (emailError) {
        console.error("Erro ao enviar email (não crítico):", emailError)
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Erro desconhecido ao processar diagnóstico"
      )
      console.error("Erro:", err)
    } finally {
      setIsAnalyzing(false)
    }
  }

  if (isAnalyzing) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 z-0 pointer-events-none">
          <Image
            src="/imperium/fundoclassico.png"
            alt="Fundo Imperium"
            fill
            className="object-cover opacity-100"
            priority
            quality={90}
            onError={(e) => {
              e.currentTarget.style.display = "none"
            }}
          />
          <div className="absolute inset-0 bg-[#0a0a0a]/40"></div>
        </div>
        <div className="text-center space-y-4 relative z-10">
          <Loader2 className="h-12 w-12 animate-spin text-primary mx-auto" />
          <h2 className="text-2xl font-bold">Processando Diagnóstico...</h2>
          <p className="text-muted-foreground">
            Nossa IA está analisando seus dados e calculando o custo de
            oportunidade
          </p>
        </div>
      </div>
    )
  }

  if (formData && analysis) {
    return (
      <div className="min-h-screen bg-luxury py-20 px-6 relative overflow-hidden">
        <div className="fixed inset-0 z-0 opacity-10 pointer-events-none">
          <Image
            src="/imperium/fundoclassico.png"
            alt="Fundo Imperium"
            fill
            className="object-cover"
            onError={(e) => {
              e.currentTarget.style.display = "none"
            }}
          />
        </div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16 space-y-6">
            <div className="divider-luxury w-24 mx-auto mb-8"></div>
            <h1 className="text-6xl md:text-7xl font-normal mb-6 text-gold-luxury tracking-wide">
              Diagnóstico Completo
            </h1>
            <div className="divider-luxury w-24 mx-auto"></div>
            <p className="text-sm font-light text-[#888888] tracking-widest uppercase mt-8">
              {formData.companyName} — {formData.niche}
            </p>
          </div>
          <ResultsDashboard formData={formData} analysis={analysis} />
        </div>
      </div>
    )
  }

  return (
      <div className="min-h-screen bg-luxury py-20 px-6 relative overflow-hidden">
        <div className="fixed inset-0 z-0 pointer-events-none">
          <Image
            src="/imperium/fundoclassico.png"
            alt="Fundo Imperium"
            fill
            className="object-cover opacity-100"
            priority
            quality={90}
            onError={(e) => {
              e.currentTarget.style.display = "none"
            }}
          />
          <div className="absolute inset-0 bg-[#0a0a0a]/40"></div>
        </div>
        
        <div className="max-w-3xl mx-auto relative z-10">
          <div className="text-center mb-24 space-y-8">
          <div className="divider-luxury w-32 mx-auto mb-16"></div>
          
          <div className="flex justify-center mb-12">
            <div className="relative w-full max-w-md">
              <Image
                src="/imperium/logovertical.png"
                alt="Imperium Logo"
                width={3274}
                height={787}
                className="w-full h-auto object-contain"
                quality={100}
                priority
                unoptimized={false}
                sizes="(max-width: 768px) 100vw, 400px"
                onError={(e) => {
                  e.currentTarget.src = "/imperium/logohorizontal.png"
                }}
              />
            </div>
          </div>
          
          <h2 className="text-xl md:text-2xl font-light text-[#b0b0b0] tracking-widest uppercase mb-12">
            Diagnostic Engine
          </h2>
          <div className="divider-luxury w-32 mx-auto"></div>
          <p className="text-base font-light text-[#888888] tracking-wide max-w-2xl mx-auto leading-relaxed mt-12">
            Descubra quanto dinheiro sua empresa está perdendo por falta de automação e inteligência artificial
          </p>
        </div>

        {error && (
          <div className="mb-6 p-4 rounded-lg bg-destructive/20 border border-destructive text-destructive">
            <p className="font-semibold">Erro ao processar:</p>
            <p>{error}</p>
          </div>
        )}

        <DiagnosticForm onComplete={handleFormComplete} />
      </div>
    </div>
  )
}
