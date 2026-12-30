# Plano de Execução - Melhorias Visuais

## Visão Geral
Este plano descreve as melhorias necessárias em 6 áreas críticas do design visual do projeto OS-LP, baseadas na investigação realizada.

---

## 1. Hierarquia Visual

### Problema
- Uso inconsistente de tamanhos de fonte misturando utilitários Tailwind (`text-3xl`) com valores pixelados (`[48px]`)
- Saltos abruptos entre breakpoints (md para lg: 24px para 48px)

### Soluções
- [ ] Formalizar escala de tipografia usando tokens CSS `var(--font-*)` em vez de valores raw
- [ ] Criar classe utility `font-display`/`font-headline`/`font-body` padronizadas
- [ ] Garantir que `lg:text-[size]` use valores consistentes com o token `fontSize` do Tailwind config
- [ ] Atualizar HeroSection para usar classes semânticas ao invés de `text-3xl md:text-4lg lg:text-[48px]`
- [ ] Verificar consistência em todos os componentes (SectionHeader, BusinessPanel, etc.)

### Arquivos impactados
- `src/common/HeroSection.tsx`
- `src/common/SectionHeader.tsx`
- `src/common/BusinessPanel.tsx`
- `tailwind.config.ts`
- `src/tokens.ts`

---

## 2. Grade de 8 Pontos

### Problema
- Tokens de espaçamento usam incrementos de meio rem (0.25rem, 1.5rem, 2.5rem) não são estritamente 8-point
- Valores: 4px, 8px, 12px, 16px, 24px, 32px, 48px, 64px são os esperados para grid 8-points

### Soluções
- [ ] Remapear `spacing` token no `tokens.ts` para valores estritamente 8-points
- [ ] Atualizar `tailwind.config.ts` para usar escala 8-points consistente
- [ ] Criar utilitários `space-xxs`, `space-xs`, `space-sm`, `space-md`, `space-lg`, `space-xl` padronizados
- [ ] Verificar e corrigir todos os componentes que usam spacing manual

### Arquivos impactados
- `src/tokens.ts`
- `tailwind.config.ts`
- `src/components/**/*` (todos os componentes que usam spacing)

---

## 3. Escala de Fontes

### Problema
- Escala de 10px a 48px não tem razão proporcional consistente
- Razões atuais: 48/32=1.5, 32/24=1.33, 24/18=1.33, 18/14=1.28, 14/12=1.16

### Soluções
- [ ] Definir razão consistente (recomendado: 1.25x ou 1.33x) para toda a escala
- [ ] Recalcular todos os `fontSize` tokens mantendo razão proporcional
- [ ] Atualizar `tailwind.config.ts` fontSize para usar escala consistente
- [ ] Atualizar `src/tokens.ts` typography para refletir nova escala
- [ ] Verificar alturas de lineHeight mantêm razão com os novos tamanhos

### Arquivos impactados
- `src/tokens.ts`
- `tailwind.config.ts`
- Todos os componentes que definem fontSize explicitamente

---

## 4. Imagem de Ponta a Ponta

### Problema
- Nenhuma imagem true full-bleed estendendo além do container `max-w-container(1280px)`
- HeroSection e componentes similares ficam com margens laterais

### Soluções
- [ ] Criar classe/utilitário `full-bleed` para sections que precisam estender até a borda
- [ ] Modificar HeroSection para permitir imagem/vídeo full-bleed quando desejado
- [ ] Adicionar padrão de background image covering o viewport em sections de hero
- [ ] Garantir que `overflow-hidden` seja aplicado apropriadamente para contenção

### Arquivos impactados
- `src/common/HeroSection.tsx`
- `src/common/HeroBackdrop.tsx`
- `tailwind.config.ts` (se precisar de novo max-width)
- `src/app/layout.tsx` (se houver layout global)

---

## 5. Vidro em Camadas

### Problema
- Efeitos glass ad-hoc com blur levels e gradient patterns inconsistentes
- BusinessPanel usa `panel-glow` + `blur-2xl`, HeroBackdrop tem overlays múltiplos, componentes usam `backdrop-blur` de forma isolada

### Soluções
- [ ] Criar sistema de glass variants: `glass-sm`, `glass`, `glass-lg`
- [ ] Cada variante deve ter: blur level consistente, gradient pattern padronizado, border treatment unificado
- [ ] Centralizar padrões de radial-gradient em um lugar único (ex: `src/styles/glass.ts`)
- [ ] Atualizar BusinessPanel para usar o novo sistema glass
- [ ] Atualizar HeroBackdrop e outros componentes que usam backdrop-blur

### Arquivos impactados
- `src/common/BusinessPanel.tsx`
- `src/common/HeroBackdrop.tsx`
- `src/styles/glass.ts` (novo arquivo)
- `src/components/**/*` que usam backdrop-blur

---

## 6. Luz Ambiente (Ambient Lighting)

### Problema
- Iluminação three.js básica: apenas `ambientLight(0.7)` + `pointLight` + Particles
- Cena feels flat comparada aos effects glass em CSS

### Soluções
- [ ] Adicionar `hemisphereLight` para fill suave (sky/ground colors)
- [ ] Aumentar `ambientLight` de 0.7 para 1.0-1.2
- [ ] Adicionar `fog` sutil conectado à paleta de cores
- [ ] Implementar HDRI environment lighting via `RGBELoader` ou `ShadowBox`
- [ ] Garantir que lighting reaja ao tema dark/light via paleta `getThreePalette()`
- [ ] Revisar `HeroCoreScene.tsx` e `HeroBackdropScene.tsx`

### Arquivos impactados
- `src/three/palette.ts`
- `src/three/HeroCoreScene.tsx`
- `src/three/HeroBackdropScene.tsx`
- `src/three/OrbitRing.tsx`
- `src/three/LazyOnView.tsx`

---

## Prioridade de Execução

### Sprint 1 (Foundation)
1. Hierarquia Visual - padronizar font sizes em HeroSection e SectionHeader
2. Grade 8 Pontos - remapear tokens de spacing

### Sprint 2 (Design System)
3. Escala de Fontes - implementar razão proporcional consistente
4. Vidro em Camadas - criar sistema de variants glass

### Sprint 3 (Visual Polish)
5. Imagem Full-Bleed - adicionar padrões de full-bleed para hero sections
6. Luz Ambiente - melhorar iluminação three.js

---

## Critérios de Sucesso

- [ ] Todos os font sizes seguem escala proporcional consistente (razão 1.25x ou 1.33x)
- [ ] Spacing tokens são estritamente 8-points (8px increments a partir de 4px base)
- [ ] Glass effects usam variantes definidas (`glass-sm`, `glass`, `glass-lg`)
- [ ] Hero sections suportam modo full-bleed quando necessário
- [ ] Cena three.js tem lighting adequado com hemisphereLight e fog
- [ ] Consistência visual em dark e light themes