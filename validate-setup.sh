#!/bin/bash

# ✅ VALIDATION CHECKLIST - Imperium Phase 1
# Este script valida se tudo está configurado corretamente

set -e

echo "═══════════════════════════════════════════════════════════"
echo "  ✅ IMPERIUM DIAGNOSTIC ENGINE - VALIDATION CHECKLIST"
echo "═══════════════════════════════════════════════════════════"
echo ""

GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m'

check_passed=0
check_failed=0

# Função para validar
check() {
  local name=$1
  local command=$2
  
  if eval "$command" > /dev/null 2>&1; then
    echo -e "${GREEN}✓${NC} $name"
    ((check_passed++))
  else
    echo -e "${RED}✗${NC} $name"
    ((check_failed++))
  fi
}

echo "📋 1. VERIFICAÇÕES DE ARQUIVO"
echo ""
check "Arquivo .env.local existe" "test -f .env.local"
check "Arquivo middleware.ts existe" "test -f middleware.ts"
check "Schema Prisma existe" "test -f prisma/schema.prisma"
check "Arquivo package.json atualizado" "grep -q 'prisma:generate' package.json"

echo ""
echo "📦 2. VERIFICAÇÕES DE DEPENDÊNCIAS"
echo ""
check "Node.js instalado" "command -v node"
check "npm instalado" "command -v npm"
check "Prisma instalado localmente" "test -d node_modules/prisma"
check "@clerk/nextjs instalado" "test -d node_modules/@clerk/nextjs"
check "TypeScript instalado" "test -d node_modules/typescript"

echo ""
echo "🌍 3. VERIFICAÇÕES DE VARIÁVEIS DE AMBIENTE"
echo ""
if grep -q "DATABASE_URL=" .env.local 2>/dev/null; then
  db_url=$(grep "DATABASE_URL=" .env.local | cut -d'=' -f2)
  if [ ! -z "$db_url" ] && [ "$db_url" != "your_database_url_here" ]; then
    echo -e "${GREEN}✓${NC} DATABASE_URL configurada"
    ((check_passed++))
  else
    echo -e "${RED}✗${NC} DATABASE_URL não configurada corretamente"
    ((check_failed++))
  fi
else
  echo -e "${RED}✗${NC} DATABASE_URL não encontrada em .env.local"
  ((check_failed++))
fi

if grep -q "NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=" .env.local 2>/dev/null; then
  clerk_key=$(grep "NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=" .env.local | cut -d'=' -f2)
  if [ ! -z "$clerk_key" ] && [ "$clerk_key" != "your_publishable_key_here" ]; then
    echo -e "${GREEN}✓${NC} CLERK_PUBLISHABLE_KEY configurada"
    ((check_passed++))
  else
    echo -e "${RED}✗${NC} CLERK_PUBLISHABLE_KEY não configurada corretamente"
    ((check_failed++))
  fi
else
  echo -e "${RED}✗${NC} CLERK_PUBLISHABLE_KEY não encontrada em .env.local"
  ((check_failed++))
fi

if grep -q "CLERK_SECRET_KEY=" .env.local 2>/dev/null; then
  clerk_secret=$(grep "CLERK_SECRET_KEY=" .env.local | cut -d'=' -f2)
  if [ ! -z "$clerk_secret" ] && [ "$clerk_secret" != "your_secret_key_here" ]; then
    echo -e "${GREEN}✓${NC} CLERK_SECRET_KEY configurada"
    ((check_passed++))
  else
    echo -e "${RED}✗${NC} CLERK_SECRET_KEY não configurada corretamente"
    ((check_failed++))
  fi
else
  echo -e "${RED}✗${NC} CLERK_SECRET_KEY não encontrada em .env.local"
  ((check_failed++))
fi

echo ""
echo "📁 4. VERIFICAÇÕES DE ESTRUTURA DE PASTAS"
echo ""
check "Diretório /app/admin existe" "test -d app/admin"
check "Diretório /app/api/leads existe" "test -d app/api/leads"
check "Diretório /app/api/diagnostics existe" "test -d app/api/diagnostics"
check "Diretório /prisma existe" "test -d prisma"

echo ""
echo "📄 5. VERIFICAÇÕES DE ROTAS"
echo ""
check "app/admin/layout.tsx existe" "test -f app/admin/layout.tsx"
check "app/admin/page.tsx existe" "test -f app/admin/page.tsx"
check "app/admin/leads/page.tsx existe" "test -f app/admin/leads/page.tsx"
check "app/api/leads/route.ts existe" "test -f app/api/leads/route.ts"
check "app/api/diagnostics/route.ts existe" "test -f app/api/diagnostics/route.ts"
check "app/sign-in/page.tsx existe" "test -f app/sign-in/page.tsx"
check "app/sign-up/page.tsx existe" "test -f app/sign-up/page.tsx"

echo ""
echo "🛠️  6. VERIFICAÇÕES DE CONFIGURAÇÃO"
echo ""
check "Prisma client tipo correto" "grep -q '@prisma/client' lib/prisma.ts"
check "Audit.ts tem logAction()" "grep -q 'logAction' lib/audit.ts"
check "middleware.ts tem authMiddleware" "grep -q 'authMiddleware' middleware.ts"
check "schema.prisma tem tabela leads" "grep -q 'model Lead' prisma/schema.prisma"
check "schema.prisma tem tabela diagnostics" "grep -q 'model Diagnostic' prisma/schema.prisma"

echo ""
echo "═══════════════════════════════════════════════════════════"
echo ""
echo "📊 RESULTADO FINAL"
echo ""
echo -e "${GREEN}✓ Passaram: $check_passed${NC}"
echo -e "${RED}✗ Falharam: $check_failed${NC}"
echo ""

if [ $check_failed -eq 0 ]; then
  echo -e "${GREEN}🎉 TODOS OS TESTES PASSARAM!${NC}"
  echo ""
  echo "Próximo passo: Execute as migrações do banco de dados"
  echo ""
  echo "  npm run prisma:generate"
  echo "  npm run prisma:migrate"
  echo ""
  echo "Depois inicie o servidor:"
  echo ""
  echo "  npm run dev"
  echo ""
  exit 0
else
  echo -e "${RED}❌ ALGUNS TESTES FALHARAM${NC}"
  echo ""
  echo "Verifique os problemas acima e tente novamente"
  echo ""
  exit 1
fi
