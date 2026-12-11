---
title: Publikimi i WebC SSG dhe i motorit Markdown pa rregulla të përgjithshme
date: 2026-12-06T12:00:00Z
---

# Publikimi i WebC SSG dhe i motorit Markdown pa rregulla të përgjithshme

Sot prezantojmë zyrtarisht motorin e grupeve të faqeve statike `@webc.site/site` dhe procesin tonë të zhvilluar vetë për renderimin e Markdown / MathML me makinë gjendjesh pa rregulla të përgjithshme.

## Përditësimi i arkitekturës këtë herë

- Konfigurimi deklarues `site.nt` nxit ndërtimin e HTML-it statik në shumë gjuhë, faqet e shkurtë për kalimin ndërmjet gjuhëve (`< 1.5KB`) dhe daljen e Sitemap / RSS
- Makina gjendjesh me karaktere të thjeshta për analizimin e CommonMark, tabelave GFM, listave të detyrave, njoftimeve GitHub Alert dhe zbulimit të formulave `$...$` / `$$...$$`
- Gjeneron automatikisht të gjithë paketën e ikonave RealFavicon (keshimi `.favicon.hash` anashkalon rasterizimin e përsëritur) dhe abonimet RSS me kanale të ndara sipas gjuhës, të bazuara në `history.csv`
- Komponentët responsivë të navigimit sipër `ui/Side` dhe `ui/NavMenu`, që mbështetin si lidhjet e nxjerra drejtpërdrejt për SEO, ashtu edhe ndërveprimin me sirtarë me shenja në pajisjet celulare
