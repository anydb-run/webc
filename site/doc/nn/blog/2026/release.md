---
title: Lansering av WebC SSG og Markdown-motoren utan regulære uttrykk
date: 2026-12-06T12:00:00Z
---

# Lansering av WebC SSG og Markdown-motoren utan regulære uttrykk

I dag lanserer vi offisielt statisk nettsidegruppe-motoren `@webc.site/site` og vår eigenutvikla Markdown-/MathML-renderingspipe basert på ein tilstandsmaskin utan regulære uttrykk.

## Denne arkitekturoppgraderinga

- Den deklarative `site.nt`-konfigurasjonen driv byggering av statisk HTML på fleire språk, stubbsider for språkskifting (`< 1.5KB`) og Sitemap / RSS-utskrift
- Ein rein teiknbasert tilstandsmaskin parser CommonMark, GFM-tabellar, oppgavelistar, GitHub Alert og oppdaging av formler med `$...$` / `$$...$$`
- Genererer automatisk heile RealFavicon-ikonsettet (`.favicon.hash`-cachen hoppar over duplisert rasterisering) og fleirspråklege RSS-prenumerasjonar per kanal basert på `history.csv`
- Responsiv toppnavigeringskomponent `ui/Side` og `ui/NavMenu`, med støtte for både direkte lenkjer for SEO og gesterelatert skuffeinteraksjon på mobil
