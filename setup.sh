#!/bin/bash

# Setup do Imperium Diagnostic - Phase 1 Implementation

echo "🚀 Iniciando setup do Imperium Diagnostic System..."

# Passo 1: Instalar dependências
echo "📦 Instalando dependências..."
npm install

# Passo 2: Configurar arquivo .env
echo "⚙️ Criando arquivo .env..."
if [ ! -f .env.local ]; then
  cp .env.example .env.local
  echo "✅ .env.local criado. Abra o arquivo e configure:"
  echo "   - DATABASE_URL (Supabase PostgreSQL)"
  echo "   - CLERK_PUBLISHABLE_KEY e CLERK_SECRET_KEY"
  echo "   - OPENAI_API_KEY"
  echo "   - RESEND_API_KEY"
else
  echo "⚠️ .env.local já existe, pulando criação"
fi

# Passo 3: Gerar Prisma Client
echo "🔧 Gerando Prisma Client..."
npx prisma generate

# Passo 4: Rodar migrações
echo "🗄️ Rodando migrações do banco de dados..."
npx prisma migrate dev --name init

# Passo 5: Seed do banco (opcional)
echo "🌱 Populando banco de dados com dados iniciais..."
# npx prisma db seed

echo ""
echo "✅ Setup completo!"
echo ""
echo "Próximas etapas:"
echo "1. Configure os valores em .env.local"
echo "2. Execute: npm run dev"
echo "3. Acesse: http://localhost:3000"
echo ""
echo "Para acessar o Admin Dashboard:"
echo "1. Vá para http://localhost:3000/admin"
echo "2. Faça login com sua conta Clerk"
echo ""
