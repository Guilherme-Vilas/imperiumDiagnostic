import jsPDF from "jspdf"

interface DiagnosticData {
  empresa: {
    nome: string
    niche: string
    email: string
    whatsapp: string
    faturamento: string
    tamanhoTime: number
  }
  comercial: {
    leadsMensais: number
    tempoResposta: string
    gargalos: string[]
  }
  operacao: {
    horasManuaisPorDia: number
    nivelAutomacao: string
    ticketMedio: number
  }
  escalabilidade: {
    podeDobrarSemContratar: string | boolean
    impactoAusencia: string
  }
  analise: {
    vazamentoFinanceiro: number
    desperdicioTempo: number
    prejuizoTotal: number
    economiaPotencial: number
    scoreSobrevivencia: number
    insightCritico: string
    automacoesRecomendadas: string[]
  }
  dataGeracao: string
}

export function generateDiagnosticPDF(data: DiagnosticData, companyName: string): void {
  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
  })

  const pageWidth = doc.internal.pageSize.getWidth()
  const pageHeight = doc.internal.pageSize.getHeight()
  const margin = 20
  const contentWidth = pageWidth - 2 * margin
  let yPosition = margin

  const goldColor = "#c9a961"
  const darkColor = "#0a0a0a"
  const grayColor = "#888888"
  const lightGrayColor = "#b0b0b0"

  const addDivider = (y: number) => {
    doc.setDrawColor(201, 169, 97)
    doc.setLineWidth(0.5)
    doc.line(margin, y, pageWidth - margin, y)
  }

  const addText = (
    text: string,
    x: number,
    y: number,
    options: {
      size?: number
      color?: string
      align?: "left" | "center" | "right"
      font?: "normal" | "bold"
    } = {}
  ) => {
    const {
      size = 12,
      color = darkColor,
      align = "left",
      font = "normal",
    } = options

    doc.setFontSize(size)
    doc.setTextColor(color)
    doc.setFont("helvetica", font)
    doc.text(text, x, y, { align })
  }

  addText("IMPERIUM", pageWidth / 2, yPosition, {
    size: 24,
    color: goldColor,
    align: "center",
    font: "bold",
  })
  yPosition += 8
  addText("Diagnostic Engine", pageWidth / 2, yPosition, {
    size: 10,
    color: grayColor,
    align: "center",
  })
  yPosition += 10
  addDivider(yPosition)
  yPosition += 8

  addText("Diagnóstico Completo", pageWidth / 2, yPosition, {
    size: 18,
    color: goldColor,
    align: "center",
    font: "bold",
  })
  yPosition += 8
  addText(`${data.empresa.nome} — ${data.empresa.niche}`, pageWidth / 2, yPosition, {
    size: 9,
    color: grayColor,
    align: "center",
  })
  yPosition += 12
  addDivider(yPosition)
  yPosition += 15

  addText("Prejuízo Anual Estimado", pageWidth / 2, yPosition, {
    size: 10,
    color: grayColor,
    align: "center",
  })
  yPosition += 8
  addText(
    `R$ ${data.analise.prejuizoTotal.toLocaleString("pt-BR", {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    })}`,
    pageWidth / 2,
    yPosition,
    {
      size: 32,
      color: goldColor,
      align: "center",
      font: "bold",
    }
  )
  yPosition += 15
  addDivider(yPosition)
  yPosition += 15

  addText("Métricas Principais", margin, yPosition, {
    size: 14,
    color: goldColor,
    font: "bold",
  })
  yPosition += 10

  addText("Vazamento Financeiro", margin, yPosition, {
    size: 11,
    color: goldColor,
  })
  yPosition += 6
  addText(
    `R$ ${data.analise.vazamentoFinanceiro.toLocaleString("pt-BR", {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    })}`,
    margin,
    yPosition,
    { size: 16, color: goldColor, font: "bold" }
  )
  addText("Perda anual por leads não convertidos", margin + 60, yPosition, {
    size: 9,
    color: grayColor,
  })
  yPosition += 12

  addText("Desperdício de Tempo", margin, yPosition, {
    size: 11,
    color: goldColor,
  })
  yPosition += 6
  addText(
    `R$ ${data.analise.desperdicioTempo.toLocaleString("pt-BR", {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    })}`,
    margin,
    yPosition,
    { size: 16, color: goldColor, font: "bold" }
  )
  addText("Custo anual de horas manuais", margin + 60, yPosition, {
    size: 9,
    color: grayColor,
  })
  yPosition += 12

  addText("Score de Sobrevivência", margin, yPosition, {
    size: 11,
    color: goldColor,
  })
  yPosition += 6
  addText(`${data.analise.scoreSobrevivencia}/100`, margin, yPosition, {
    size: 16,
    color: goldColor,
    font: "bold",
  })
  addText("Escalabilidade do modelo atual", margin + 60, yPosition, {
    size: 9,
    color: grayColor,
  })
  yPosition += 15

  if (yPosition > pageHeight - 40) {
    doc.addPage()
    yPosition = margin
  }

  addDivider(yPosition)
  yPosition += 15

  addText("Economia Potencial", pageWidth / 2, yPosition, {
    size: 12,
    color: grayColor,
    align: "center",
  })
  yPosition += 8
  addText(
    `R$ ${data.analise.economiaPotencial.toLocaleString("pt-BR", {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    })}/ano`,
    pageWidth / 2,
    yPosition,
    {
      size: 24,
      color: goldColor,
      align: "center",
      font: "bold",
    }
  )
  yPosition += 15
  addDivider(yPosition)
  yPosition += 15

  addText("Insight Crítico", margin, yPosition, {
    size: 14,
    color: goldColor,
    font: "bold",
  })
  yPosition += 8
  const insightLines = doc.splitTextToSize(data.analise.insightCritico, contentWidth)
  addText(insightLines.join(" "), margin, yPosition, {
    size: 10,
    color: lightGrayColor,
  })
  yPosition += insightLines.length * 5 + 10

  if (yPosition > pageHeight - 40) {
    doc.addPage()
    yPosition = margin
  }

  if (data.analise.automacoesRecomendadas.length > 0) {
    addDivider(yPosition)
    yPosition += 10
    addText("Automações Prioritárias Recomendadas", margin, yPosition, {
      size: 14,
      color: goldColor,
      font: "bold",
    })
    yPosition += 8

    data.analise.automacoesRecomendadas.forEach((automation, index) => {
      if (yPosition > pageHeight - 30) {
        doc.addPage()
        yPosition = margin
      }
      addText(`${String(index + 1).padStart(2, "0")}.`, margin, yPosition, {
        size: 10,
        color: goldColor,
      })
      const autoLines = doc.splitTextToSize(automation, contentWidth - 15)
      addText(autoLines.join(" "), margin + 10, yPosition, {
        size: 10,
        color: lightGrayColor,
      })
      yPosition += autoLines.length * 5 + 5
    })
  }

  const footerY = pageHeight - 15
  addDivider(footerY - 5)
  addText(
    `Gerado em ${new Date(data.dataGeracao).toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })}`,
    pageWidth / 2,
    footerY,
    {
      size: 8,
      color: grayColor,
      align: "center",
    }
  )
  addText("Imperium Diagnostic Engine v1.0", pageWidth / 2, footerY + 5, {
    size: 8,
    color: grayColor,
    align: "center",
  })

  const fileName = `diagnostico-${companyName.toLowerCase().replace(/\s+/g, "-")}-${new Date().toISOString().split("T")[0]}.pdf`
  doc.save(fileName)
}
