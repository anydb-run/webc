---
date: 2026-12-06T12:00:00Z
tag: #ssg #markdown
---

# WebC SSG og nul-regulær Markdown-motor lanceres

I dag introducerer vi officielt den statiske websitemotor `@webc.site/site` samt vores egenudviklede Markdown-/MathML-gengivningspipeline baseret på en nul-regulær tilstandsmaskine.

## Denne arkitekturopgradering

- Den deklarative `site.nt`-konfiguration driver bygning af statisk HTML på flere sprog, stubsider til sprogskift (mindre end `< 1.5KB`) samt output af Sitemap og RSS
- En ren tegn-baseret tilstandsmaskine parserer CommonMark, GFM-tabeller, opgavelister, GitHub Alerts samt formelnotation `$...$` og `$$...$$`
- Generer automatisk et komplet sæt RealFavicon-ikoner (gem en oversigt over cache-ikoner, og spring gentagen rasterisering over) samt flersprogede, kanalopdelte RSS-abonnementer baseret på `history.csv`
- De responsive topnavigationskomponenter `ui/Side` og `ui/NavMenu` understøtter både direkte SEO-udskrivning af links og gesturbaserede skuffemenuer på mobilen
