---
title: WebC SSG en nulreguliere Markdown-enjin bekendgestel
date: 2026-12-06T12:00:00Z
---

# WebC SSG en nulreguliere Markdown-enjin bekendgestel

Vandag voer ons amptelik `@webc.site/site` se statiese webwerf-enjin en ons eie nulreguliere-toestandsmasjien-Markdown / MathML-afwerkingspyplyn in.

## Hierdie argitektuur-opgradering

- Declaratiewe `site.nt`-konfigurasie dryf meertalige statiese HTML-bou, taalomskakel-stopblaaie (`< 1.5KB`) en Sitemap / RSS-uitvoer aan
- Suiwer-tekens-toestandsmasjien ontleed CommonMark, GFM-tabelle, taaklyste, GitHub Alert en `$...$` / `$$...$$`-formuleherkenning
- Genereer outomaties die volledige RealFavicon-ikoonstel (`.favicon.hash`-kas oorslaan herhaalde rasterning) en meertalige, per-kanaal RSS-onderskrywings op grond van `history.csv`
- Responsiewe bokant-navigasiekomponente `ui/Side` en `ui/NavMenu`, wat sowel SEO-reguitskakels as mobiele gebaarlaai-interaksies akkomodeer
