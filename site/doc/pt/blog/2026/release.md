---
title: Lançamento do WebC SSG e do motor Markdown sem expressões regulares
date: 2026-12-06T12:00:00Z
---

# Lançamento do WebC SSG e do motor Markdown sem expressões regulares

Hoje introduzimos oficialmente o motor de sites estáticos `@webc.site/site` e nosso pipeline de renderização de Markdown / MathML com máquina de estados sem expressões regulares, desenvolvido internamente.

## Desta atualização de arquitetura

- A configuração declarativa `site.nt` impulsiona a construção de HTML estático multilíngue, páginas de transição entre idiomas (`< 1.5KB`) e a geração de Sitemap / RSS
- Máquina de estados baseada apenas em caracteres que analisa CommonMark, tabelas GFM, listas de tarefas, GitHub Alert e detecta fórmulas `$...$` / `$$...$$`
- Geração automática do conjunto completo de ícones RealFavicon (com cache `.favicon.hash` para evitar rasterização repetida) e assinaturas RSS multilíngues por canal, baseadas em `history.csv`
- Componentes responsivos de navegação superior `ui/Side` e `ui/NavMenu`, compatíveis com links diretos para SEO e interação por gestos de gaveta em dispositivos móveis
