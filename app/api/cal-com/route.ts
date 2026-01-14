import { NextRequest, NextResponse } from "next/server"

interface CalComBookingRequest {
  eventTypeId: number
  start: string // ISO 8601 format
  responses: {
    name: string
    email: string
    notes?: string
    metadata?: Record<string, any>
  }
  timeZone: string
  language: string
}

export async function POST(request: NextRequest) {
  try {
    const apiKey = process.env.CAL_COM_API_KEY
    const calComBaseUrl = process.env.CAL_COM_BASE_URL || "https://agenda.imperiumia.com.br"
    const eventTypeId = process.env.CAL_COM_EVENT_ID

    if (!apiKey) {
      return NextResponse.json(
        { error: "CAL_COM_API_KEY não configurada" },
        { status: 500 }
      )
    }

    if (!eventTypeId) {
      return NextResponse.json(
        { error: "CAL_COM_EVENT_ID não configurada" },
        { status: 500 }
      )
    }

    const body = await request.json()
    const { start, name, email, notes, metadata } = body

    if (!start || !name || !email) {
      return NextResponse.json(
        { error: "Campos obrigatórios: start, name, email" },
        { status: 400 }
      )
    }

    const bookingData: CalComBookingRequest = {
      eventTypeId: parseInt(eventTypeId),
      start: start,
      responses: {
        name,
        email,
        notes: notes || "",
        metadata: metadata || {},
      },
      timeZone: "America/Sao_Paulo",
      language: "pt",
    }

    const response = await fetch(`${calComBaseUrl}/api/v1/bookings`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify(bookingData),
    })

    if (!response.ok) {
      const errorData = await response.json()
      console.error("Erro na API do Cal.com:", errorData)
      return NextResponse.json(
        {
          error: "Erro ao criar agendamento",
          details: errorData.message || "Erro desconhecido",
        },
        { status: response.status }
      )
    }

    const booking = await response.json()

    return NextResponse.json({
      success: true,
      booking: {
        id: booking.id,
        uid: booking.uid,
        startTime: booking.startTime,
        endTime: booking.endTime,
        status: booking.status,
        meetingUrl: booking.meetingUrl,
      },
    })
  } catch (error) {
    console.error("Erro ao processar agendamento:", error)
    return NextResponse.json(
      {
        error: "Erro ao processar agendamento",
        details: error instanceof Error ? error.message : "Erro desconhecido",
      },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  try {
    const apiKey = process.env.CAL_COM_API_KEY
    const calComBaseUrl = process.env.CAL_COM_BASE_URL || "https://agenda.imperiumia.com.br"
    const calComUsername = process.env.CAL_COM_USERNAME || "imperium"

    if (!apiKey) {
      return NextResponse.json(
        { error: "CAL_COM_API_KEY não configurada" },
        { status: 500 }
      )
    }

    const response = await fetch(
      `${calComBaseUrl}/api/v1/event-types?username=${calComUsername}`,
      {
        headers: {
          Authorization: `Bearer ${apiKey}`,
        },
      }
    )

    if (!response.ok) {
      const errorData = await response.json()
      return NextResponse.json(
        {
          error: "Erro ao buscar tipos de evento",
          details: errorData.message || "Erro desconhecido",
        },
        { status: response.status }
      )
    }

    const eventTypes = await response.json()

    return NextResponse.json({
      success: true,
      eventTypes: eventTypes.eventTypes || [],
    })
  } catch (error) {
    console.error("Erro ao buscar tipos de evento:", error)
    return NextResponse.json(
      {
        error: "Erro ao buscar tipos de evento",
        details: error instanceof Error ? error.message : "Erro desconhecido",
      },
      { status: 500 }
    )
  }
}
