---
title: Rilis WebC SSG dan Mesin Markdown Tanpa Regex
date: 2026-12-06T12:00:00Z
---

# Rilis WebC SSG dan Mesin Markdown Tanpa Regex

Hari ini kami secara resmi memperkenalkan mesin grup situs statis `@webc.site/site` serta alur kerja render Markdown / MathML berbasis mesin status tanpa regex yang kami kembangkan sendiri.

## Peningkatan Arsitektur Kali Ini

- Konfigurasi `site.nt` deklaratif yang menggerakkan pembangunan HTML statis multibahasa, halaman stub lompat bahasa (`< 1.5KB`), dan output Sitemap / RSS
- Mesin status karakter murni yang memparse CommonMark, tabel GFM, daftar tugas, GitHub Alert, serta pendeteksian rumus `$...$` / `$$...$$`
- Produksi otomatis seluruh set ikon RealFavicon (cache `.favicon.hash` untuk melewati rasterisasi berulang) dan langganan RSS multibahasa per kanal berbasis `history.csv`
- Komponen navigasi atas responsif `ui/Side` dan `ui/NavMenu`, mendukung tautan langsung untuk SEO sekaligus interaksi laci geser sentuhan di perangkat seluler
