import { defineConfig } from '@prisma/config'

export default defineConfig({
  datasource: {
    url: process.env.DATABASE_URL, // Aqui é onde o Migrate vai buscar a conexão
  },
})