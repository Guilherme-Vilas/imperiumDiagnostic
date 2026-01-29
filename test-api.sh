#!/bin/bash

# Script para testar os endpoints após setup

echo "🧪 Testando Imperium Diagnostic API..."
echo ""

# Cores para output
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

BASE_URL="http://localhost:3000"

# Função para testar endpoint
test_endpoint() {
  local method=$1
  local endpoint=$2
  local data=$3
  local expected_code=$4
  
  echo -e "${YELLOW}[TEST]${NC} $method $endpoint"
  
  if [ "$method" = "POST" ]; then
    response=$(curl -s -w "\n%{http_code}" -X POST "$BASE_URL$endpoint" \
      -H "Content-Type: application/json" \
      -d "$data")
  else
    response=$(curl -s -w "\n%{http_code}" -X GET "$BASE_URL$endpoint")
  fi
  
  http_code=$(echo "$response" | tail -n1)
  body=$(echo "$response" | sed '$d')
  
  if [[ "$http_code" =~ ^[2].*$ ]]; then
    echo -e "${GREEN}✓ Sucesso${NC} (HTTP $http_code)"
  else
    echo -e "${RED}✗ Erro${NC} (HTTP $http_code)"
    echo "Response: $body"
  fi
  echo ""
}

# Teste 1: GET leads (deve retornar array vazio ou com dados)
test_endpoint "GET" "/api/leads" "" "200"

# Teste 2: POST lead (criar novo lead)
test_endpoint "POST" "/api/leads" '{
  "companyName": "Test Company",
  "email": "test@example.com",
  "phone": "+55 11 9999-9999",
  "industry": "software",
  "size": 50,
  "revenue": 1000000,
  "processes": ["Faturamento", "RH"],
  "mainChallenge": "Automação de processos",
  "budget": 50000,
  "timeline": "imediato"
}' "201"

# Teste 3: Página principal (deve retornar HTML)
echo -e "${YELLOW}[TEST]${NC} GET /"
response=$(curl -s -w "\n%{http_code}" "$BASE_URL/")
http_code=$(echo "$response" | tail -n1)

if [[ "$http_code" =~ ^[2].*$ ]]; then
  echo -e "${GREEN}✓ Sucesso${NC} (HTTP $http_code)"
else
  echo -e "${RED}✗ Erro${NC} (HTTP $http_code)"
fi
echo ""

echo -e "${GREEN}✅ Testes Concluídos!${NC}"
echo ""
echo "Se todos passaram, o sistema está funcionando!"
echo ""
echo "Próximos passos:"
echo "1. Acesse http://localhost:3000 para testar o formulário"
echo "2. Acesse http://localhost:3000/admin para ver o dashboard"
echo "3. Verifique os dados no banco: npx prisma studio"
