---
title: WebC SSG și motorul Markdown fără regex – lansare
date: 2026-12-06T12:00:00Z
---

# WebC SSG și motorul Markdown fără regex – lansare

Astăzi introducem oficial motorul de site-uri statice `@webc.site/site` și pipeline-ul nostru propriu de randare Markdown / MathML bazat pe mașini de stare fără regex.

## Upgrade-ul arhitectural actual

- Configurația declarativă `site.nt` conduce la generarea de HTML static multilingv, pagini-pivot pentru comutarea limbii (`< 1.5KB`) și export Sitemap / RSS
- Mașină de stare pe caractere care analizează CommonMark, tabele GFM, liste de sarcini, alerte GitHub și detectează formulele `$...$` / `$$...$$`
- Generare automată a setului complet de pictograme RealFavicon (cache-ul `.favicon.hash` ocolește rasterizarea repetată) și abonamente RSS multilingve pe canale, bazate pe `history.csv`
- Componente responsive de navigare superioară `ui/Side` și `ui/NavMenu`, care combină linkuri direct indexate pentru SEO cu interacțiunea prin gesturi de tip sertar pe mobil
