import { NextRequest, NextResponse } from "next/server"
import { Resend } from "resend"
import { prisma } from "@/lib/prisma"
import { logInteraction } from "@/lib/audit"

interface DiagnosisPayload {
  email: string
  name: string
  diagnosis: {
    finance_leak: number
    hours_wasted: number
    opportunity_cost: number
    pain_score: number
    recommendation: string
  }
  companyName?: string
  leadId?: string
}

function formatCurrency(value: number): string {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value)
}

function formatHours(hours: number): string {
  if (hours < 1) return `${Math.round(hours * 60)} min`
  return `${Math.round(hours)} h`
}

export async function POST(request: NextRequest) {
  try {
    if (!process.env.RESEND_API_KEY) {
      return NextResponse.json(
        { error: "RESEND_API_KEY não configurada" },
        { status: 500 }
      )
    }

    const resend = new Resend(process.env.RESEND_API_KEY)
    const body: DiagnosisPayload = await request.json()
    const { email, name, diagnosis, companyName, leadId } = body

    // Validação básica
    if (!email || !diagnosis || diagnosis.finance_leak === undefined) {
      return NextResponse.json(
        { error: "Email e diagnosis são obrigatórios" },
        { status: 400 }
      )
    }

    // Registrar interação se leadId for fornecido
    if (leadId) {
      try {
        await logInteraction({
          leadId,
          type: "email_sent",
          description: "Email com diagnóstico enviado ao cliente",
          metadata: {
            emailProvider: "resend",
            recipient: email,
            painScore: diagnosis.pain_score,
          },
        })
      } catch (error) {
        console.warn("Erro ao registrar interação:", error)
      }
    }

    const severity =
      diagnosis.pain_score >= 8
        ? "CRÍTICA"
        : diagnosis.pain_score >= 6
          ? "ALTA"
          : diagnosis.pain_score >= 4
            ? "MÉDIA"
            : "BAIXA"

    // Determinar color por severidade
    const severityColor =
      diagnosis.pain_score >= 8
        ? "#d32f2f"
        : diagnosis.pain_score >= 6
          ? "#f57c00"
          : diagnosis.pain_score >= 4
            ? "#fbc02d"
            : "#388e3c"

    const emailHtml = `
<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Diagnóstico - Imperium.IA</title>
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
      background: linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%);
      color: #333;
      line-height: 1.6;
    }
    .wrapper {
      max-width: 600px;
      margin: 0 auto;
      background: #ffffff;
    }
    .header {
      background: linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%);
      color: white;
      padding: 40px 30px;
      text-align: center;
      border-bottom: 4px solid #c9a961;
    }
    .header-icon {
      font-size: 48px;
      margin-bottom: 15px;
    }
    .header h1 {
      font-size: 24px;
      font-weight: 700;
      line-height: 1.3;
      margin-bottom: 8px;
    }
    .header p {
      font-size: 13px;
      opacity: 0.9;
      letter-spacing: 0.5px;
    }
    .severity-badge {
      display: inline-block;
      background: ${severityColor};
      color: white;
      padding: 6px 16px;
      border-radius: 20px;
      font-weight: 600;
      font-size: 12px;
      margin-top: 12px;
      letter-spacing: 1px;
    }
    .content {
      padding: 40px 30px;
    }
    .greeting {
      font-size: 16px;
      color: #333;
      margin-bottom: 25px;
    }
    .metric-box {
      background: linear-gradient(135deg, ${severityColor}15 0%, ${severityColor}08 100%);
      border-left: 4px solid ${severityColor};
      padding: 20px;
      border-radius: 6px;
      margin-bottom: 20px;
    }
    .metric-label {
      font-size: 11px;
      color: #666;
      text-transform: uppercase;
      letter-spacing: 1px;
      margin-bottom: 8px;
    }
    .metric-value {
      font-size: 32px;
      font-weight: 700;
      color: ${severityColor};
      line-height: 1;
    }
    .metric-subtitle {
      font-size: 12px;
      color: #999;
      margin-top: 6px;
    }
    .section-title {
      font-size: 14px;
      font-weight: 600;
      color: #1a1a1a;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      margin-top: 30px;
      margin-bottom: 15px;
      padding-bottom: 10px;
      border-bottom: 2px solid #f0f0f0;
    }
    .insight {
      background: #f5f5f5;
      padding: 20px;
      border-radius: 6px;
      font-style: italic;
      color: #555;
      margin: 20px 0;
      border-left: 4px solid #c9a961;
    }
    .recommendation {
      background: linear-gradient(135deg, #c9a961 0%, #b8954a 100%);
      color: white;
      padding: 25px;
      border-radius: 6px;
      margin: 25px 0;
      text-align: center;
    }
    .recommendation-label {
      font-size: 11px;
      text-transform: uppercase;
      letter-spacing: 1px;
      opacity: 0.95;
      margin-bottom: 10px;
    }
    .recommendation-text {
      font-size: 16px;
      font-weight: 600;
      line-height: 1.5;
    }
    .cta-section {
      background: #f9f9f9;
      padding: 30px;
      border-radius: 6px;
      text-align: center;
      margin: 30px 0;
    }
    .cta-text {
      font-size: 14px;
      color: #555;
      margin-bottom: 15px;
    }
    .cta-button {
      display: inline-block;
      background: linear-gradient(135deg, #c9a961 0%, #b8954a 100%);
      color: white;
      padding: 14px 40px;
      text-decoration: none;
      border-radius: 4px;
      font-weight: 600;
      font-size: 14px;
      letter-spacing: 0.5px;
      transition: transform 0.2s, box-shadow 0.2s;
    }
    .cta-button:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 16px rgba(201, 169, 97, 0.3);
    }
    .data-row {
      display: flex;
      justify-content: space-between;
      padding: 10px 0;
      border-bottom: 1px solid #f0f0f0;
      font-size: 13px;
    }
    .data-row:last-child {
      border-bottom: none;
    }
    .data-label {
      color: #888;
      font-weight: 500;
    }
    .data-value {
      color: #333;
      font-weight: 600;
    }
    .footer {
      background: #f9f9f9;
      padding: 20px 30px;
      text-align: center;
      font-size: 11px;
      color: #999;
      border-top: 1px solid #f0f0f0;
    }
    .footer-link {
      color: #c9a961;
      text-decoration: none;
      font-weight: 600;
    }
  </style>
</head>
<body>
  <div class="wrapper">
    <!-- HEADER -->
    <div class="header">
      <div class="header-icon">⚠️</div>
      <h1>Diagnóstico de Operações</h1>
      <p>Análise de Perda Financeira e Oportunidades</p>
      <div class="severity-badge">Severidade: ${severity}</div>
    </div>

    <!-- CONTENT -->
    <div class="content">
      <div class="greeting">
        Olá <strong>${name}</strong>,
        <br><br>
        Realizamos uma análise profunda das operações de sua empresa. <strong>Os dados são preocupantes.</strong>
      </div>

      <!-- PRIMARY METRICS -->
      <div class="metric-box">
        <div class="metric-label">💰 Vazamento Financeiro Mensal</div>
        <div class="metric-value">${formatCurrency(diagnosis.finance_leak)}</div>
        <div class="metric-subtitle">Ou <strong>${formatCurrency(diagnosis.finance_leak * 12)}</strong> por ano</div>
      </div>

      <div class="metric-box">
        <div class="metric-label">⏰ Desperdício de Tempo Semanal</div>
        <div class="metric-value">${formatHours(diagnosis.hours_wasted)}</div>
        <div class="metric-subtitle">Seu time está fazendo trabalho repetitivo que poderia ser automatizado</div>
      </div>

      <div class="metric-box">
        <div class="metric-label">🎯 Oportunidade de Ganho</div>
        <div class="metric-value">${formatCurrency(diagnosis.opportunity_cost)}</div>
        <div class="metric-subtitle">Potencial de melhoria se implementar as recomendações</div>
      </div>

      <!-- INSIGHT -->
      <div class="section-title">Análise Crítica</div>
      <div class="insight">
        "${diagnosis.recommendation}"
      </div>

      <!-- RECOMMENDATION -->
      <div class="recommendation">
        <div class="recommendation-label">✨ Recomendação Urgente</div>
        <div class="recommendation-text">
          Implemente automação nos processos críticos. Cada semana de atraso custa mais ${formatCurrency(diagnosis.finance_leak)}.
        </div>
      </div>

      <!-- CTA -->
      <div class="cta-section">
        <div class="cta-text">
          <strong>Quer entender como multiplicar seus resultados?</strong>
          <br>
          Agende uma estratégia personalizada com nossos especialistas.
        </div>
        <a href="${process.env.NEXT_PUBLIC_CALENDLY_URL || "https://calendly.com/imperiumia"}" class="cta-button">
          📅 Agendar Estratégia Gratuita
        </a>
      </div>

      <!-- DETAILS -->
      <div class="section-title">Detalhes da Análise</div>
      <div class="data-row">
        <span class="data-label">Empresa:</span>
        <span class="data-value">${companyName || name}</span>
      </div>
      <div class="data-row">
        <span class="data-label">Email de Contato:</span>
        <span class="data-value">${email}</span>
      </div>
      <div class="data-row">
        <span class="data-label">Score de Severidade:</span>
        <span class="data-value">${diagnosis.pain_score}/10</span>
      </div>
      <div class="data-row">
        <span class="data-label">Data da Análise:</span>
        <span class="data-value">${new Date().toLocaleDateString("pt-BR")}</span>
      </div>
    </div>

    <!-- FOOTER -->
    <div class="footer">
      <p>
        Este é um diagnóstico automatizado gerado pela <a href="https://imperiumia.com" class="footer-link">Imperium.IA</a>
        <br>
        © 2026 Imperium Diagnostic Engine. Todos os direitos reservados.
      </p>
    </div>
  </div>
</body>
</html>
    `

    const emailText = `
⚠️ DIAGNÓSTICO CRÍTICO - Sua empresa está perdendo dinheiro

RESUMO EXECUTIVO
${name}, sua operação tem problemas sérios que precisam ser resolvidos agora.

NÚMEROS DA REALIDADE
💰 Vazamento Financeiro: ${formatCurrency(diagnosis.finance_leak)}/mês (${formatCurrency(diagnosis.finance_leak * 12)}/ano)
⏰ Desperdício de Tempo: ${formatHours(diagnosis.hours_wasted)}/semana
🎯 Oportunidade de Ganho: ${formatCurrency(diagnosis.opportunity_cost)}
📊 Score de Severidade: ${diagnosis.pain_score}/10 (${severity})

ANÁLISE
"${diagnosis.recommendation}"

O QUE FAZER AGORA
1. Implemente automação nas áreas críticas
2. Cada semana de inação custa mais ${formatCurrency(diagnosis.finance_leak)}
3. Agende uma estratégia com nossos especialistas

AGENDAR CONSULTA GRATUITA
${process.env.NEXT_PUBLIC_CALENDLY_URL || "https://calendly.com/imperiumia"}

---
Imperium.IA Diagnostic Engine
© 2026 Todos os direitos reservados
    `

    const fromEmail = process.env.RESEND_FROM_EMAIL || "diagnostico@imperiumia.com.br"
    const fromName = "⚠️ Imperium.IA"

    const response = await resend.emails.send({
      from: `${fromName} <${fromEmail}>`,
      to: [email],
      subject: `⚠️ [Imperium.IA] Diagnóstico Relatório: Sua operação está em risco financeiro`,
      html: emailHtml,
      text: emailText,
      replyTo: "suporte@imperiumia.com.br",
    })

    // Log sucesso
    console.log(`✅ Email enviado para ${email}:`, response.id)

    return NextResponse.json({
      success: true,
      messageId: response.id,
      recipient: email,
    })
  } catch (error) {
    console.error("❌ Erro ao enviar email:", error)
    return NextResponse.json(
      {
        error: "Erro ao enviar email",
        details: error instanceof Error ? error.message : "Erro desconhecido",
      },
      { status: 500 }
    )
  }
}
