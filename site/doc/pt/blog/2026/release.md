---
date: 2026-12-06T12:00:00Z
tag: #ssg #markdown
---

# Lançamento do WebC SSG e do motor Markdown sem expressões regulares

Hoje introduzimos oficialmente o motor de sites estáticos `@webc.site/site` e nosso pipeline de renderização de Markdown / MathML com máquina de estados sem expressões regulares, desenvolvido internamente.

## Desta atualização de arquitetura

- A configuração declarativa `site.nt` impulsiona a construção de HTML estático multilíngue, páginas de transição entre idiomas (`< 1.5KB`) e a geração de Sitemap / RSS
- Máquina de estados baseada apenas em caracteres que analisa CommonMark, tabelas GFM, listas de tarefas, GitHub Alert e detecta fórmulas `$...$` / `$$...$$`
- Gerar automaticamente o conjunto completo de ícones do RealFavicon (resumindo os ícones em cache e pulando a rasterização de duplicatas) e uma assinatura RSS multilíngue e segmentada por canal com base no `history.csv`
- Componentes responsivos de navegação superior `ui/Side` e `ui/NavMenu`, compatíveis com links diretos para SEO e interação por gestos de gaveta em dispositivos móveis
