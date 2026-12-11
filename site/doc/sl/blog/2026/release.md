---
title: Objava WebC SSG in Markdownovega pogonskega mehanizma brez regularnih izrazov
date: 2026-12-06T12:00:00Z
---

# Objava WebC SSG in Markdownovega pogonskega mehanizma brez regularnih izrazov

Danes uradno uvajamo pogonski mehanizem za skupine statičnih spletišč `@webc.site/site` ter lastni renderski potek za Markdown / MathML na podlagi stanjskega avtomata brez regularnih izrazov.

## Tokratna nadgradnja arhitekture

- Deklarativna konfiguracija `site.nt` poganja gradnjo večjezičnih statičnih HTML strani, prehodne strani za prehod med jeziki (manj kot `< 1.5KB`) ter izpis Sitemap / RSS
- Stanjski avtomat, ki deluje zgolj z znaki, analizira CommonMark, tabele GFM, sezname opravil, opozorila GitHub ter zaznavo formul v obliki `$...$` / `$$...$$`
- Samodejno ustvarjanje celotnega nabora ikon RealFavicon (predpomnik `.favicon.hash` preskoči ponovno rasterizacijo) ter večjezične RSS naročnine, razdeljene po kanalih na podlagi `history.csv`
- Odzivni komponenti zgornje navigacije `ui/Side` in `ui/NavMenu`, ki združujejo neposredno izpisane povezave za SEO in mobilno vlečno interakcijo s gestami
