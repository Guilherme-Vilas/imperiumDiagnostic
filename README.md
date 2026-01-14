# Imperium Diagnostic Engine v1.0

Sistema de diagnóstico empresarial de alta conversão (High-Ticket Lead Gen) que calcula o custo de oportunidade através de análise de IA.

## 🎯 Objetivo

Coletar dados empresariais, processar via GPT-4o e entregar um dashboard de "Custo de Oportunidade" que gere urgência imediata para agendamento de consultoria.

## 🚀 Stack Tecnológica

- **Framework**: Next.js 14+ (App Router)
- **UI**: Tailwind CSS + Shadcn/UI + Framer Motion
- **Charts**: Recharts
- **Validação**: Zod + React Hook Form
- **IA**: OpenAI GPT-4o

## 📦 Instalação

```bash
# Instalar dependências
npm install

# Configurar variáveis de ambiente
cp .env.example .env
# Editar .env e adicionar:
# OPENAI_API_KEY=sua_chave_aqui
# NEXT_PUBLIC_CALENDLY_URL=https://calendly.com/seu-usuario/consulta

# Rodar em desenvolvimento
npm run dev

# Build para produção
npm run build
npm start
```

## 🔧 Configuração

### Variáveis de Ambiente

Crie um arquivo `.env` na raiz do projeto:

```env
OPENAI_API_KEY=sk-...
# Cal.com - URL do evento (Self-hosted)
NEXT_PUBLIC_CAL_COM_URL=https://agenda.imperiumia.com.br/diagnostico-ia/callanalise

# Cal.com - API (Opcional - para criar agendamentos programaticamente)
CAL_COM_BASE_URL=https://agenda.imperiumia.com.br
CAL_COM_API_KEY=cal_xxx
CAL_COM_EVENT_ID=123456
CAL_COM_USERNAME=imperium
```

### Cal.com

O sistema integra com Cal.com self-hosted da Imperium:

1. **Embed/Widget (Recomendado)**: Usa a URL do Cal.com com parâmetros pré-preenchidos
   - Configure `NEXT_PUBLIC_CAL_COM_URL` com a URL completa do evento
   - URL padrão: `https://agenda.imperiumia.com.br/diagnostico-ia/callanalise`
   - O sistema passa automaticamente o nome da empresa via URL params

2. **API REST (Opcional)**: Para criar agendamentos programaticamente
   - Crie uma API Key no Cal.com (Settings > API Keys)
   - Configure `CAL_COM_API_KEY` e `CAL_COM_EVENT_ID`
   - Use a rota `/api/cal-com` para criar bookings

## 📋 Estrutura do Diagnóstico

O formulário é dividido em 4 etapas:

1. **Contexto e Escala**: Nome, nicho, faturamento, tamanho do time
2. **O Ralo de Ouro (Comercial)**: Leads mensais, tempo de resposta, gargalos
3. **O Gargalo Invisível (Operação)**: Horas manuais, nível de automação, ticket médio
4. **Consciência de Crise**: Escalabilidade e dependência

## 🧠 Lógica de Processamento

A API `/api/analyze` envia os dados para GPT-4o com um System Prompt que calcula:

- **LEAKAGE**: Vazamento financeiro por leads não convertidos
- **WASTE**: Desperdício de horas manuais
- **SCORE DE SOBREVIVÊNCIA**: 0-100 baseado em escalabilidade
- **CRITICAL_INSIGHT**: Texto provocador sobre insustentabilidade
- **RECOMMENDED_AUTOMATIONS**: Lista de automações prioritárias

## 🎨 Estética Imperium

- Dark Mode (Slate-950)
- Gradientes sutis (Blue-Purple)
- Tipografia Inter
- Bordas com gradiente
- High-contrast para impacto visual

## 📊 Dashboard de Resultados

O dashboard exibe:

- **Card de Destaque**: Prejuízo anual estimado (vermelho neon)
- **Métricas**: Vazamento, Desperdício, Score de Sobrevivência
- **Gráfico Comparativo**: Custo Atual vs. Com IA Aplicada
- **Insight Crítico**: Análise gerada pela IA
- **Automações Recomendadas**: Lista priorizada
- **CTA Matador**: Botão para agendamento no Cal.com

## 🔒 Segurança

- Nunca exponha a `OPENAI_API_KEY` no frontend
- A API route processa tudo no servidor
- Validação de dados com Zod

## 📝 Próximos Passos

1. Adicionar analytics (Google Analytics / Plausible)
2. Implementar salvamento de diagnósticos (opcional)
3. A/B testing de CTAs
4. Integração com CRM (HubSpot, Pipedrive)

## 🛠️ Desenvolvimento

```bash
# Lint
npm run lint

# Type checking
npx tsc --noEmit
```

## 📄 Licença

Proprietário - Grupo TRIUM/CUSTODIAM (Imperium, Arion, Nexi)
