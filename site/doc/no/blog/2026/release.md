---
title: Lansering av WebC SSG og Markdown-motoren uten regulære uttrykk
date: 2026-12-06T12:00:00Z
---

# Lansering av WebC SSG og Markdown-motoren uten regulære uttrykk

I dag lanserer vi offisielt den statiske nettstedsmotoren `@webc.site/site` og vår egenutviklede Markdown-/MathML-gjenkjenningspipeline basert på en tilstandsmaskin uten regulære uttrykk.

## Denne arkitekturoppgraderingen

- Den deklarative `site.nt`-konfigurasjonen styrer flerspråklig statisk HTML-bygging, stubbsider for språkveksling (`< 1.5KB`) samt Sitemap- og RSS-utdata
- En ren tegnbasert tilstandsmaskin analyserer CommonMark, GFM-tabeller, oppgavelister, GitHub-advarsler samt oppdagelse av formler innen `$...$` og `$$...$$`
- Genererer automatisk hele RealFavicon-ikonsettet (`.favicon.hash`-cachen hopper over gjentatt rasterisering) og flerspråklige RSS-abonnement per kanal basert på `history.csv`
- Responsive toppnavigasjonskomponenter `ui/Side` og `ui/NavMenu` som både støtter direkte lenker for SEO og fingerstyrte skuffeinteraksjoner på mobil
