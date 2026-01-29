import { prisma } from "@/lib/prisma"
import { auth } from "@clerk/nextjs/server"

export async function logAction({
  action,
  resource,
  resourceId,
  changes = null,
}: {
  action: "create" | "read" | "update" | "delete"
  resource: string
  resourceId: string
  changes?: any
}) {
  try {
    const { userId } = await auth()
    if (!userId) return

    const user = await prisma.user.findUnique({
      where: { clerkId: userId },
    })

    if (!user) return

    await prisma.auditLog.create({
      data: {
        userId: user.id,
        action,
        resource,
        resourceId,
        changes,
      },
    })
  } catch (error) {
    console.error("Erro ao registrar auditoria:", error)
  }
}

export async function logInteraction({
  leadId,
  type,
  description = "",
  metadata = {},
}: {
  leadId: string
  type: string
  description?: string
  metadata?: any
}) {
  return prisma.interaction.create({
    data: {
      leadId,
      type,
      description,
      metadata,
    },
  })
}
