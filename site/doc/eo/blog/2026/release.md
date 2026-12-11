---
title: Lanĉo de WebC SSG kaj nula-regulara Markdown-motoro
date: 2026-12-06T12:00:00Z
---

# Lanĉo de WebC SSG kaj nula-regulara Markdown-motoro

Hodiaŭ ni oficiale enkondukas la statikan tretpaĝaran grupan motoron `@webc.site/site` kaj nian memdisvolitan nul-regularan ŝtuman rendigan pipojn por Markdown / MathML.

## Ĉi-foja arkitektura ĝisdatigo

- Declarata `site.nt`-agordo regas plurlingvan statikan HTML-konstruadon, lingvajn saltaĵ-stubpaĝojn (`< 1.5KB`) kaj eligojn de Sitemap / RSS
- Pura signo-ŝtumaŝino analizas CommonMark, GFM-tabulojn, tasklistojn kaj GitHub-Alertojn, kaj detektas formulojn `$...$` / `$$...$$`
- Aŭtomata generado de la plena RealFavicon-ikonsaro (la kachado per `.favicon.hash` preterlasas ripetan rasterigon) kaj plurlingvaj RSS-abonoj laŭ kanaloj bazitaj sur `history.csv`
- Respondecaj supraj navigaj komponantoj `ui/Side` kaj `ui/NavMenu`, kiuj samtempe subtenas rektajn SEO-ligilojn kaj manĝestrajn tirkestrajn interagojn sur poŝtelefonoj
