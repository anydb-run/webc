---
date: 2026-12-06T12:00:00Z
tag: #ssg #markdown
---

# WebC SSG a Markdown engine bez regulárnych výrazov – oficiálne vydanie

Dnes oficiálne uvádzame statický multi-site engine `@webc.site/site` a vlastný renderovací pipeline Markdown / MathML založený na stavovom automate bez regulárnych výrazov.

## Aktualizácia architektúry

- Deklaratívna konfigurácia `site.nt` riadi viacjazyčné statické HTML buildy, medzistránky pre prepínanie jazyka (`< 1.5KB`) a výstup Sitemap / RSS
- Čistý znakový stavový automat analyzuje CommonMark, tabuľky GFM, úlohové zoznamy, upozornenia GitHub a deteguje vzorce `$...$` / `$$...$$`
- Automaticky generovať kompletný súbor ikon RealFavicon (súhrn ikon v vyrovnávacej pamäti, preskočiť opakovanú rasterizáciu) a viacjazyčné RSS odbery podľa kanálov na základe `history.csv`
- Reaktívne komponenty horného navigačného panela `ui/Side` a `ui/NavMenu` – priame SEO odkazy aj interakcia s posuvným panelom gestami na mobilných zariadeniach
