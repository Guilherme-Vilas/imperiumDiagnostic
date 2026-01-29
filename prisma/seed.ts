import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient()

async function main() {
  console.log("🌱 Iniciando seed do banco de dados...")

  // Criar usuário admin
  const adminUser = await prisma.user.upsert({
    where: { clerkId: "demo-admin-user" },
    update: {},
    create: {
      clerkId: "demo-admin-user",
      email: "admin@imperium.com",
      name: "Admin",
    },
  })

  console.log(`✅ Admin criado: ${adminUser.email}`)
  console.log("✅ Seed concluído com sucesso!")
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })
