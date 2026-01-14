# Setup Rápido - Imperium Diagnostic Engine

## 1. Instalação de Dependências

```bash
npm install
```

## 2. Configuração de Assets Imperium

Adicione os arquivos de identidade visual na pasta `public/imperium/`:

- `logovertical.png` (ou `.svg`) - Logo vertical da Imperium
- `fundoclassico.png` (ou `.jpg`) - Fundo clássico da Imperium  
- `Icon.png` (ou `.ico`, `.svg`) - Ícone/Favicon da Imperium

**Nota**: O sistema funciona mesmo sem esses arquivos (usa fallbacks), mas para a identidade visual completa, adicione-os.

## 3. Configuração de Variáveis de Ambiente

Crie um arquivo `.env` na raiz do projeto:

```env
OPENAI_API_KEY=sk-sua-chave-openai-aqui
# Cal.com - URL do evento (Self-hosted Imperium)
NEXT_PUBLIC_CAL_COM_URL=https://agenda.imperiumia.com.br/diagnostico-ia/callanalise

# Cal.com - API (Opcional - para criar agendamentos programaticamente)
CAL_COM_BASE_URL=https://agenda.imperiumia.com.br
CAL_COM_API_KEY=cal_xxx
CAL_COM_EVENT_ID=123456
CAL_COM_USERNAME=imperium
```

### Como obter a chave da OpenAI:

1. Acesse https://platform.openai.com/api-keys
2. Crie uma nova chave de API
3. Copie e cole no `.env`

### Configurar Cal.com:

**Opção 1: Embed/Widget (Recomendado - Mais Simples)**

1. A URL padrão já está configurada: `https://agenda.imperiumia.com.br/diagnostico-ia/callanalise`
2. Se precisar alterar, configure `NEXT_PUBLIC_CAL_COM_URL` no `.env` com a URL completa do evento
3. O sistema passa automaticamente o nome da empresa e dados do diagnóstico via URL params

**Opção 2: API REST (Opcional - Para integração programática)**

1. Acesse o painel do Cal.com self-hosted e vá em Settings > API Keys
2. Crie uma nova API Key
3. Copie a chave e cole como `CAL_COM_API_KEY`
4. Obtenha o Event Type ID do evento desejado
5. Configure `CAL_COM_EVENT_ID` com o ID do evento

## 4. Executar o Projeto

```bash
# Desenvolvimento
npm run dev

# Acesse: http://localhost:3000
```

## 5. Build para Produção

```bash
npm run build
npm start
```

## ⚠️ Importante

- Nunca commite o arquivo `.env` no Git
- A chave da OpenAI deve ser mantida em segredo
- Teste o fluxo completo antes de colocar em produção

## 🐛 Troubleshooting

### Erro: "OPENAI_API_KEY não configurada"
- Verifique se o arquivo `.env` existe na raiz
- Confirme que a variável está escrita corretamente
- Reinicie o servidor após criar/editar o `.env`

### Erro: "Cannot find module"
- Execute `npm install` novamente
- Verifique se todas as dependências estão no `package.json`

### Erro de TypeScript
- Execute `npx tsc --noEmit` para verificar erros
- Alguns erros podem desaparecer após instalar as dependências
