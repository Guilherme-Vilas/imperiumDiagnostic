"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { motion, AnimatePresence } from "framer-motion"
import { diagnosticSchema, type DiagnosticFormData } from "@/lib/schema"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { ArrowRight, ArrowLeft, Loader2 } from "lucide-react"

const BOTTLENECKS = [
  "Falta de follow-up",
  "Time sobrecarregado",
  "Dados espalhados",
  "Leads frios",
]

interface DiagnosticFormProps {
  onComplete: (data: DiagnosticFormData) => void
}

export function DiagnosticForm({ onComplete }: DiagnosticFormProps) {
  const [currentStep, setCurrentStep] = useState(1)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [selectedBottlenecks, setSelectedBottlenecks] = useState<string[]>([])

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setValue,
    trigger,
  } = useForm<DiagnosticFormData>({
    resolver: zodResolver(diagnosticSchema),
    mode: "onChange",
    defaultValues: {
      companyName: "",
      niche: "",
      email: "",
      whatsapp: "",
      revenueRange: undefined,
      teamSize: undefined,
      monthlyLeads: undefined,
      responseTime: undefined,
      bottlenecks: [],
      manualHoursPerDay: 0,
      automationLevel: undefined,
      averageTicket: undefined,
      canDoubleWithoutHiring: false,
      absenceImpact: "",
    },
  })

  const watchedManualHours = watch("manualHoursPerDay", 0)
  const watchedCanDouble = watch("canDoubleWithoutHiring", false)

  const toggleBottleneck = (bottleneck: string) => {
    const newBottlenecks = selectedBottlenecks.includes(bottleneck)
      ? selectedBottlenecks.filter((b) => b !== bottleneck)
      : [...selectedBottlenecks, bottleneck]
    setSelectedBottlenecks(newBottlenecks)
    setValue("bottlenecks", newBottlenecks)
  }

  const nextStep = async () => {
    let fieldsToValidate: (keyof DiagnosticFormData)[] = []

    switch (currentStep) {
      case 1:
        fieldsToValidate = ["companyName", "niche", "email", "whatsapp", "revenueRange", "teamSize"]
        break
      case 2:
        fieldsToValidate = ["monthlyLeads", "responseTime", "bottlenecks"]
        break
      case 3:
        fieldsToValidate = ["manualHoursPerDay", "automationLevel", "averageTicket"]
        break
      case 4:
        fieldsToValidate = ["canDoubleWithoutHiring", "absenceImpact"]
        break
    }

    const isValid = await trigger(fieldsToValidate)
    if (isValid) {
      setCurrentStep((prev) => Math.min(prev + 1, 4))
    }
  }

  const prevStep = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1))
  }

  const onSubmit = async (data: DiagnosticFormData) => {
    setIsSubmitting(true)
    try {
      onComplete(data)
    } catch (error) {
      console.error("Erro ao processar formulário:", error)
    } finally {
      setIsSubmitting(false)
    }
  }

  const progress = (currentStep / 4) * 100

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="w-full max-w-2xl mx-auto">
      <div className="mb-16">
        <div className="flex items-center justify-between mb-4">
          <span className="text-xs font-light text-[#888888] tracking-widest uppercase">
            Etapa {currentStep} de 4
          </span>
          <span className="text-xs font-light text-gold-luxury tracking-widest">
            {Math.round(progress)}%
          </span>
        </div>
        <Progress value={progress} />
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Card>
            {currentStep === 1 && (
              <CardContent className="pt-10 space-y-8">
                <CardHeader>
                  <CardTitle>Contexto e Escala</CardTitle>
                  <CardDescription>
                    Precisamos entender o tamanho do seu negócio
                  </CardDescription>
                </CardHeader>

                <div className="space-y-8">
                  <div>
                    <label className="text-xs font-light mb-4 block text-[#b0b0b0] tracking-widest uppercase">
                      Nome da Empresa
                    </label>
                    <Input
                      {...register("companyName")}
                      placeholder="Ex: Tech Solutions Ltda"
                    />
                    {errors.companyName && (
                      <p className="text-sm text-destructive mt-1">
                        {errors.companyName.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="text-xs font-light mb-4 block text-[#b0b0b0] tracking-widest uppercase">
                      Nicho de Atuação
                    </label>
                    <Input
                      {...register("niche")}
                      placeholder="Ex: SaaS B2B, E-commerce, Consultoria"
                    />
                    {errors.niche && (
                      <p className="text-sm text-destructive mt-1">
                        {errors.niche.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="text-xs font-light mb-4 block text-[#b0b0b0] tracking-widest uppercase">
                      Email
                    </label>
                    <Input
                      type="email"
                      {...register("email")}
                      placeholder="seu@email.com"
                    />
                    {errors.email && (
                      <p className="text-sm text-destructive mt-1">
                        {errors.email.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="text-xs font-light mb-4 block text-[#b0b0b0] tracking-widest uppercase">
                      WhatsApp
                    </label>
                    <Input
                      type="tel"
                      {...register("whatsapp")}
                      placeholder="(11) 99999-9999"
                    />
                    {errors.whatsapp && (
                      <p className="text-sm text-destructive mt-1">
                        {errors.whatsapp.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="text-xs font-light mb-4 block text-[#b0b0b0] tracking-widest uppercase">
                      Faixa de Faturamento Mensal
                    </label>
                    <Select {...register("revenueRange")} defaultValue="">
                      <option value="">Selecione...</option>
                      <option value="ate-50k">Até R$ 50k</option>
                      <option value="50k-200k">R$ 50k - R$ 200k</option>
                      <option value="200k-500k">R$ 200k - R$ 500k</option>
                      <option value="500k-plus">R$ 500k+</option>
                    </Select>
                    {errors.revenueRange && (
                      <p className="text-sm text-destructive mt-1">
                        {errors.revenueRange.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="text-xs font-light mb-4 block text-[#b0b0b0] tracking-widest uppercase">
                      Tamanho do Time (Operacional + Comercial)
                    </label>
                    <Input
                      type="number"
                      {...register("teamSize", { valueAsNumber: true })}
                      placeholder="Ex: 10"
                      min="1"
                    />
                    {errors.teamSize && (
                      <p className="text-sm text-destructive mt-1">
                        {errors.teamSize.message}
                      </p>
                    )}
                  </div>
                </div>
              </CardContent>
            )}

            {currentStep === 2 && (
              <CardContent className="pt-10 space-y-8">
                <CardHeader>
                  <CardTitle>O Ralo de Ouro</CardTitle>
                  <CardDescription>
                    Como está sua operação comercial hoje?
                  </CardDescription>
                </CardHeader>

                <div className="space-y-4">
                  <div>
                    <label className="text-xs font-light mb-4 block text-[#b0b0b0] tracking-widest uppercase">
                      Quantos leads chegam por mês?
                    </label>
                    <Input
                      type="number"
                      {...register("monthlyLeads", { valueAsNumber: true })}
                      placeholder="Ex: 100"
                      min="0"
                    />
                    {errors.monthlyLeads && (
                      <p className="text-sm text-destructive mt-1">
                        {errors.monthlyLeads.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="text-xs font-light mb-4 block text-[#b0b0b0] tracking-widest uppercase">
                      Tempo médio de primeira resposta
                    </label>
                    <Select {...register("responseTime")} defaultValue="">
                      <option value="">Selecione...</option>
                      <option value="<5min">Menos de 5 minutos</option>
                      <option value="5-30min">5 a 30 minutos</option>
                      <option value="1h-4h">1h a 4h</option>
                      <option value="4h-plus">4h+</option>
                      <option value="dia-seguinte">Dia seguinte</option>
                    </Select>
                    {errors.responseTime && (
                      <p className="text-sm text-destructive mt-1">
                        {errors.responseTime.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="text-xs font-light mb-4 block text-[#b0b0b0] tracking-widest uppercase">
                      Qual o maior gargalo? (Selecione todos que se aplicam)
                    </label>
                    <div className="space-y-2">
                      {BOTTLENECKS.map((bottleneck) => (
                        <label
                          key={bottleneck}
                          className="flex items-center space-x-2 cursor-pointer p-2 rounded hover:bg-accent"
                        >
                          <Checkbox
                            checked={selectedBottlenecks.includes(bottleneck)}
                            onChange={() => toggleBottleneck(bottleneck)}
                          />
                          <span className="text-sm">{bottleneck}</span>
                        </label>
                      ))}
                    </div>
                    {errors.bottlenecks && (
                      <p className="text-sm text-destructive mt-1">
                        {errors.bottlenecks.message}
                      </p>
                    )}
                  </div>
                </div>
              </CardContent>
            )}

            {currentStep === 3 && (
              <CardContent className="pt-10 space-y-8">
                <CardHeader>
                  <CardTitle>O Gargalo Invisível</CardTitle>
                  <CardDescription>
                    Quanto tempo e dinheiro você perde com tarefas manuais?
                  </CardDescription>
                </CardHeader>

                <div className="space-y-4">
                  <div>
                    <label className="text-xs font-light mb-4 block text-[#b0b0b0] tracking-widest uppercase">
                      Horas gastas/dia por colaborador em tarefas manuais
                    </label>
                    <Slider
                      min={0}
                      max={8}
                      step={0.5}
                      value={watchedManualHours}
                      onValueChange={(value) =>
                        setValue("manualHoursPerDay", value)
                      }
                    />
                    {errors.manualHoursPerDay && (
                      <p className="text-sm text-destructive mt-1">
                        {errors.manualHoursPerDay.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="text-xs font-light mb-4 block text-[#b0b0b0] tracking-widest uppercase">
                      Nível de automação atual
                    </label>
                    <Select {...register("automationLevel")} defaultValue="">
                      <option value="">Selecione...</option>
                      <option value="zero">Zero automação</option>
                      <option value="planilhas">Planilhas isoladas</option>
                      <option value="sistemas">Alguns sistemas</option>
                      <option value="ia">IA aplicada</option>
                    </Select>
                    {errors.automationLevel && (
                      <p className="text-sm text-destructive mt-1">
                        {errors.automationLevel.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="text-xs font-light mb-4 block text-[#b0b0b0] tracking-widest uppercase">
                      Ticket Médio do produto/serviço (R$)
                    </label>
                    <Input
                      type="number"
                      {...register("averageTicket", { valueAsNumber: true })}
                      placeholder="Ex: 5000"
                      min="0"
                      step="0.01"
                    />
                    {errors.averageTicket && (
                      <p className="text-sm text-destructive mt-1">
                        {errors.averageTicket.message}
                      </p>
                    )}
                  </div>
                </div>
              </CardContent>
            )}

            {currentStep === 4 && (
              <CardContent className="pt-10 space-y-8">
                <CardHeader>
                  <CardTitle>Consciência de Crise</CardTitle>
                  <CardDescription>
                    A verdade sobre a escalabilidade do seu modelo
                  </CardDescription>
                </CardHeader>

                <div className="space-y-4">
                  <div>
                    <label className="flex items-center space-x-2 cursor-pointer p-4 rounded border hover:bg-accent">
                      <Checkbox
                        checked={watchedCanDouble}
                        onChange={(e) =>
                          setValue("canDoubleWithoutHiring", e.target.checked)
                        }
                      />
                      <span className="text-sm">
                        Você conseguiria dobrar seu volume de clientes hoje sem
                        contratar ninguém?
                      </span>
                    </label>
                  </div>

                  <div>
                    <label className="text-xs font-light mb-4 block text-[#b0b0b0] tracking-widest uppercase">
                      Se você sair da empresa por 30 dias, o que acontece com o
                      faturamento?
                    </label>
                    <Textarea
                      {...register("absenceImpact")}
                      placeholder="Descreva o impacto..."
                      rows={4}
                    />
                    {errors.absenceImpact && (
                      <p className="text-sm text-destructive mt-1">
                        {errors.absenceImpact.message}
                      </p>
                    )}
                  </div>
                </div>
              </CardContent>
            )}
          </Card>
        </motion.div>
      </AnimatePresence>

      <div className="flex justify-between mt-16">
        <Button
          type="button"
          variant="outline"
          onClick={prevStep}
          disabled={currentStep === 1}
        >
          Anterior
        </Button>

        {currentStep < 4 ? (
          <Button type="button" onClick={nextStep}>
            Próximo
          </Button>
        ) : (
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Processando..." : "Ver Diagnóstico"}
          </Button>
        )}
      </div>
    </form>
  )
}
