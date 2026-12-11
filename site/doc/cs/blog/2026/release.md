---
title: WebC SSG a Markdown engine bez regulárních výrazů jsou vydány
date: 2026-12-06T12:00:00Z
---

# WebC SSG a Markdown engine bez regulárních výrazů jsou vydány

Dnes oficiálně představujeme statický multiwebový engine `@webc.site/site` a vlastní renderovací pipeline pro Markdown / MathML založenou na stavovém automatu bez regulárních výrazů.

## Aktualizace architektury

- Deklarativní konfigurace `site.nt` řídí tvorbu statického HTML v několika jazycích, mezistránek pro přepínání jazyků (`< 1.5KB`) a výstupů Sitemap / RSS.
- Čistý znakový stavový automat zpracovává CommonMark, tabulky GFM, seznamy úloh, upozornění GitHub a detekci vzorců `$...$` / `$$...$$`.
- Automaticky generuje kompletní sadu ikon RealFavicon (mezipaměť `.favicon.hash` přeskočí opakovanou rasterizaci) a vícejazyčné RSS odběry rozdělené podle kanálů na základě `history.csv`.
- Adaptivní komponenty horní navigace `ui/Side` a `ui/NavMenu` zajišťují jak přímé odkazy optimalizované pro SEO, tak interakci s posuvnou nabídkou gesty na mobilních zařízeních.
