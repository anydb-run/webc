---
title: WebC SSG un nulles regulārās izteiksmes Markdown dzinēja izlaišana
date: 2026-12-06T12:00:00Z
---

# WebC SSG un nulles regulārās izteiksmes Markdown dzinēja izlaišana

Šodien mēs oficiāli ieviešam `@webc.site/site` statisko vietņu kopas dzinēju un pašu izstrādāto nulles regulārās izteiksmes stāvokļu automāta Markdown / MathML atveides cauruli.

## Šī arhitektūras jaunināšana

- Deklaratīva `site.nt` konfigurācija vada daudzvalodu statisko HTML būvēšanu, valodu pārslēgšanas starplapu (`< 1.5KB`) un Sitemap / RSS izvadi
- Tīru simbolu stāvokļu automāts parsē CommonMark, GFM tabulas, uzdevumu sarakstus, GitHub Alert un `$...$` / `$$...$$` formulu noteikšanu
- Automātiski ģenerē visu RealFavicon ikonu komplektu (`.favicon.hash` kešatmiņa izlaiž atkārtotu rasterizēšanu) un daudzvalodu RSS abonementus pa kanāliem, pamatojoties uz `history.csv`
- Adaptīvas augšējās navigācijas komponentes `ui/Side` un `ui/NavMenu`, kas apvieno SEO tiešo saišu izvadi un mobilās ierīces žestu atvilktnes mijiedarbību
