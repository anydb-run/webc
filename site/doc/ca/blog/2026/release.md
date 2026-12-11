---
title: Llançament del motor WebC SSG i del motor Markdown sense expressions regulars
date: 2026-12-06T12:00:00Z
---

# Llançament del motor WebC SSG i del motor Markdown sense expressions regulars

Avui introduïm oficialment el motor de xarxa de llocs estàtics `@webc.site/site` i la nostra pròpia canalització de renderització Markdown / MathML amb màquina d'estats sense expressions regulars.

## Actualització arquitectònica d'aquesta versió

- La configuració declarativa `site.nt` impulsa la construcció d'HTML estàtic multilingüe, les pàgines intermediàries de canvi d'idioma (`< 1.5KB`) i l'exportació de Sitemap / RSS
- Una màquina d'estats basada únicament en caràcters analitza CommonMark, taules GFM, llistes de tasques, alertes de GitHub i la detecció de fórmules `$...$` / `$$...$$`
- Genera automàticament el conjunt complet d'icones de RealFavicon (la memòria cau `.favicon.hash` evita la rasterització repetida) i subscripcions RSS multilingües per canals basades en `history.csv`
- Components responsius de navegació superior `ui/Side` i `ui/NavMenu`, que combinen enllaços directes per a SEO amb la interacció de calaix gestual en dispositius mòbils
