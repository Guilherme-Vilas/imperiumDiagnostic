# Assets Imperium - Identidade Visual

Esta pasta contém os assets visuais da Imperium utilizados no sistema.

## Arquivos Necessários

Coloque os seguintes arquivos nesta pasta (`public/imperium/`):

### 1. `logohorizontal.png` (ou `.svg`)
- Logo horizontal da Imperium
- Formato recomendado: PNG com fundo transparente ou SVG
- Dimensões sugeridas: 300x64px (proporção horizontal)
- **Caminho no código**: `/imperium/logohorizontal.png`

### 2. `fundoclassico.png` (ou `.jpg`)
- Fundo clássico da Imperium
- Formato recomendado: PNG ou JPG
- Dimensões sugeridas: 1920x1080px (Full HD) ou maior para retina
- **Caminho no código**: `/imperium/fundoclassico.png`

### 3. `Icon.png` (ou `.ico`, `.svg`)
- Ícone/Favicon da Imperium
- Formato recomendado: PNG 32x32px, 64x64px ou SVG
- Usado como favicon do navegador
- **Caminho no código**: `/imperium/Icon.png`

## Estrutura de Pastas

```
public/
  imperium/
    logohorizontal.png (ou .svg)
    fundoclassico.png (ou .jpg)
    Icon.png (ou .ico, .svg)
    README.md (este arquivo)
```

## Uso no Sistema

Os assets são referenciados automaticamente no código:
- Logo: `/imperium/logohorizontal.png`
- Fundo: `/imperium/fundoclassico.png`
- Ícone: `/imperium/Icon.png`

## Notas Importantes

- Mantenha os nomes dos arquivos **exatamente** como especificado acima
- Para melhor performance, use SVG quando possível
- Otimize imagens antes de adicionar (TinyPNG, ImageOptim, etc.)
- O sistema está preparado para usar esses assets assim que você adicionar os arquivos
