---
title: Pelancaran Enjin WebC SSG dan Markdown Tanpa RegEX
date: 2026-12-06T12:00:00Z
---

# Pelancaran Enjin WebC SSG dan Markdown Tanpa RegEX

Hari ini kami secara rasmi memperkenalkan enjin tapak statik `@webc.site/site` dan saluran pemaparan Markdown / MathML berasaskan mesin keadaan tanpa RegEX yang dibangunkan sendiri.

## Peningkatan Seni Bina Kali Ini

- Konfigurasi deklaratif `site.nt` memacu pembinaan HTML statik berbilang bahasa, halaman stub lompatan bahasa (`< 1.5KB`), dan output Sitemap / RSS
- Mesin keadaan aksara tulen menghurai CommonMark, jadual GFM, senarai tugasan, GitHub Alert, serta pengesanan formula `$...$` / `$$...$$`
- Penjanaan automatik set ikon RealFavicon sepenuhnya (cache `.favicon.hash` untuk melangkau rasterisasi berulang) dan langganan RSS berbilang bahasa mengikut saluran berdasarkan `history.csv`
- Komponen navigasi atas responsif `ui/Side` dan `ui/NavMenu`, menyokong pautan terus untuk SEO serta interaksi laci isyarat sentuhan pada peranti mudah alih
