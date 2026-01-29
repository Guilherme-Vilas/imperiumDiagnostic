# 📧 Guia de Integração: Send-Diagnostic Email Route

## ⚠️ Visão Geral

O endpoint `POST /api/send-diagnostic` implementa a integração **brutal e profissional** de envio de diagnósticos via **Resend**.

### Características
- ✅ Subject line impactante: `⚠️ [Imperium.IA] Diagnóstico Relatório: Sua operação está em risco financeiro`
- ✅ Design responsivo com cores dinâmicas baseadas em severidade
- ✅ Destaque visual para `finance_leak` e `hours_wasted`
- ✅ Call-to-action para agendamento (Cal.com)
- ✅ Versão plain text + HTML
- ✅ Logging automático de interações
- ✅ Tratamento robusto de erros

---

## 🔧 Configuração Necessária

### Variáveis de Ambiente (.env.local)

```env
# Resend
RESEND_API_KEY=re_xxx... # Sua chave de API Resend
RESEND_FROM_EMAIL=diagnostico@imperiumia.com.br  # Email de origem
RESEND_FROM_NAME=⚠️ Imperium.IA  # Nome do remetente

# Cal.com (Optional)
NEXT_PUBLIC_CALENDLY_URL=https://calendly.com/imperiumia
```

---

## 📤 Como Usar

### Request

```bash
curl -X POST http://localhost:3000/api/send-diagnostic \
  -H "Content-Type: application/json" \
  -d '{
    "email": "cliente@empresa.com.br",
    "name": "João Silva",
    "companyName": "Tech Solutions LTDA",
    "diagnosis": {
      "finance_leak": 15000,
      "hours_wasted": 40,
      "opportunity_cost": 120000,
      "pain_score": 8,
      "recommendation": "Sua empresa está desperdiçando recursos críticos em tarefas manuais repetitivas."
    },
    "leadId": "lead_12345"  # Optional
  }'
```

### Payload Explicado

```typescript
interface DiagnosisPayload {
  email: string                    // Email do cliente
  name: string                     // Nome do contato
  diagnosis: {
    finance_leak: number           // Vazamento financeiro mensal (R$)
    hours_wasted: number           // Horas desperdiçadas por semana
    opportunity_cost: number       // Valor de oportunidade (R$)
    pain_score: number             // Severidade 1-10
    recommendation: string         // Insight crítico/recomendação
  }
  companyName?: string             // Nome da empresa (optional)
  leadId?: string                  // ID do lead para auditoria (optional)
}
```

### Response - Sucesso (200)

```json
{
  "success": true,
  "messageId": "00-abc123xyz",
  "recipient": "cliente@empresa.com.br"
}
```

### Response - Erro (400/500)

```json
{
  "error": "Erro ao enviar email",
  "details": "Email é obrigatório"
}
```

---

## 🎨 Severidade e Cores

A severidade é determinada pelo `pain_score`:

| Score | Severidade | Cor | Usar Quando |
|-------|-----------|-----|-------------|
| ≥ 8 | **CRÍTICA** | 🔴 #d32f2f | Perda > R$ 20k/mês |
| 6-7 | **ALTA** | 🟠 #f57c00 | Perda R$ 10k-20k/mês |
| 4-5 | **MÉDIA** | 🟡 #fbc02d | Perda R$ 5k-10k/mês |
| < 4 | **BAIXA** | 🟢 #388e3c | Perda < R$ 5k/mês |

---

## 📊 Estrutura do Email HTML

1. **Header** (Dark theme com warning icon)
   - Título "Diagnóstico de Operações"
   - Badge de severidade dinâmico
   - Border dourado (#c9a961)

2. **Greeting**
   - Saudação personalizada
   - Mensagem de urgência

3. **Métricas Principais** (3 boxes)
   - 💰 Vazamento Financeiro
   - ⏰ Desperdício de Tempo
   - 🎯 Oportunidade de Ganho

4. **Análise Crítica**
   - Seção de insight com styling especial
   - Text italic e border ouro

5. **Recomendação Urgente**
   - Box com gradiente dourado
   - Reforça custo de inação

6. **Call-to-Action**
   - Botão para agendar (Cal.com)
   - Texto convidativo

7. **Detalhes da Análise**
   - Empresa, Email, Score, Data
   - Formato tabular

8. **Footer**
   - Branding Imperium.IA
   - Link do site
   - Copyright

---

## 🔄 Integração com Frontend

### Exemplo com TypeScript

```typescript
async function sendDiagnosticEmail(diagnosis: DiagnosisPayload) {
  try {
    const response = await fetch('/api/send-diagnostic', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(diagnosis),
    })

    if (!response.ok) {
      const error = await response.json()
      console.error('Erro:', error.details)
      return null
    }

    const result = await response.json()
    console.log(`✅ Email enviado: ${result.messageId}`)
    return result
  } catch (error) {
    console.error('❌ Erro ao enviar:', error)
    return null
  }
}

// Uso
await sendDiagnosticEmail({
  email: 'cliente@empresa.com.br',
  name: 'João Silva',
  companyName: 'Tech Solutions',
  diagnosis: {
    finance_leak: 15000,
    hours_wasted: 40,
    opportunity_cost: 120000,
    pain_score: 8,
    recommendation: 'Implementar automação urgentemente...',
  },
  leadId: leadId, // Se disponível
})
```

---

## 🔐 Segurança & Best Practices

### ✅ Implementado

- ✅ Validação de payload obrigatório
- ✅ Tratamento de erros completo
- ✅ Logging de sucesso/erro
- ✅ Auditoria via `logInteraction()`
- ✅ Environment variables protegidas
- ✅ TypeScript para type safety

### 🚀 Recomendado

```typescript
// 1. Rate limit (use Next.js middleware)
// 2. Verificação de DKIM/SPF para Resend
// 3. A/B testing de subject lines
// 4. Tracking de abertura (Resend nativo)
// 5. Webhook para bounce/complaint
```

---

## 🧪 Testando Localmente

### Com Thunder Client / Postman

```http
POST http://localhost:3000/api/send-diagnostic
Content-Type: application/json

{
  "email": "seu-email@teste.com",
  "name": "Teste Silva",
  "companyName": "Teste LTDA",
  "diagnosis": {
    "finance_leak": 25000,
    "hours_wasted": 50,
    "opportunity_cost": 200000,
    "pain_score": 9,
    "recommendation": "Sua operação está totalmente manual. Implementar automação é urgente."
  }
}
```

---

## 📈 Casos de Uso

### Cenário 1: Lead de Alta Severidade
```json
{
  "email": "ceo@startup.com",
  "name": "Maria CEO",
  "diagnosis": {
    "pain_score": 9,
    "finance_leak": 50000
  }
}
// ➜ Email CRÍTICO com destaque máximo
```

### Cenário 2: Lead de Média Severidade
```json
{
  "email": "gerente@pmepme.com",
  "name": "Carlos Gerente",
  "diagnosis": {
    "pain_score": 5,
    "finance_leak": 5000
  }
}
// ➜ Email MÉDIA com tom consultivo
```

---

## 🔗 Links Úteis

- [Resend API Docs](https://resend.com/docs/api-reference/emails/send)
- [Cal.com Integration](https://cal.com/docs)
- [Email Template Best Practices](https://mjml.io)
- [MJML Responsive Email](https://mjml.io/try)

---

## ⚡ Logs & Debugging

### Terminal Output

```
✅ Email enviado para cliente@empresa.com.br: 00-abc123xyz
```

### Erro Comum

```
❌ Erro ao enviar email: RESEND_API_KEY não configurada

// Solução: Adicione RESEND_API_KEY ao .env.local
```

---

## 📝 Próximas Melhorias

- [ ] Template de email em A/B testing
- [ ] Webhook para tracking de aberturas
- [ ] SMS como fallback (Twilio)
- [ ] Integração com HubSpot CRM
- [ ] Dashboard de analytics de email
- [ ] Agendamento automático via Cal.com API

---

## ✨ Summary

| Aspecto | Detalhe |
|--------|---------|
| **Endpoint** | `POST /api/send-diagnostic` |
| **Auth** | Nenhuma (pode adicionar Clerk) |
| **Rate Limit** | Não (recomendado adicionar) |
| **Timeout** | 30s (Resend) |
| **Retry** | Automático via Resend |
| **Tracking** | Via `leadId` → `logInteraction()` |
| **Suporte** | suporte@imperiumia.com.br |

---

**Última atualização:** 2026-01-08
**Versão:** 1.0.0
**Status:** ✅ Produção
