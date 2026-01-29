import { z } from "zod"

export const diagnosticSchema = z.object({
  companyName: z.string().min(2, "Nome da empresa é obrigatório"),
  niche: z.string().min(2, "Nicho é obrigatório"),
  email: z.string().email("Email inválido"),
  whatsapp: z.string().min(10, "WhatsApp deve ter pelo menos 10 dígitos"),
  revenueRange: z.enum(["ate-50k", "50k-200k", "200k-500k", "500k-plus"], {
    required_error: "Selecione uma faixa de faturamento",
  }),
  teamSize: z.number().min(1, "Tamanho do time deve ser pelo menos 1"),
  
  monthlyLeads: z.number().min(0, "Número de leads deve ser positivo"),
  responseTime: z.enum(["<5min", "5-30min", "1h-4h", "4h-plus", "dia-seguinte"], {
    required_error: "Selecione o tempo médio de resposta",
  }),
  bottlenecks: z.array(z.string()).min(1, "Selecione pelo menos um gargalo"),
  mainChallenge: z.string().min(10, "Descreva o principal desafio"),
  currentProcess: z.string().optional(),
  
  manualHoursPerDay: z.number().min(0).max(8),
  automationLevel: z.enum(["zero", "planilhas", "sistemas", "ia"], {
    required_error: "Selecione o nível de automação",
  }),
  averageTicket: z.number().min(0, "Ticket médio deve ser positivo"),
  
  canDoubleWithoutHiring: z.boolean(),
  absenceImpact: z.string().min(10, "Descreva o impacto da sua ausência"),
})

export type DiagnosticFormData = z.infer<typeof diagnosticSchema>
