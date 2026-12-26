---
date: 2026-12-06T12:00:00Z
tag: #ssg #markdown
---

# WebC SSG și motorul Markdown fără regex – lansare

Astăzi introducem oficial motorul de site-uri statice `@webc.site/site` și pipeline-ul nostru propriu de randare Markdown / MathML bazat pe mașini de stare fără regex.

## Upgrade-ul arhitectural actual

- Configurația declarativă `site.nt` conduce la generarea de HTML static multilingv, pagini-pivot pentru comutarea limbii (`< 1.5KB`) și export Sitemap / RSS
- Mașină de stare pe caractere care analizează CommonMark, tabele GFM, liste de sarcini, alerte GitHub și detectează formulele `$...$` / `$$...$$`
- Generați automat setul complet de pictograme RealFavicon (cache pentru rezumatul pictogramelor, omiteți rasterizarea duplicată) și abonațiile RSS multilingve pe canale bazate pe `history.csv`
- Componente responsive de navigare superioară `ui/Side` și `ui/NavMenu`, care combină linkuri direct indexate pentru SEO cu interacțiunea prin gesturi de tip sertar pe mobil
