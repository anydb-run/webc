---
title: WebC SSG ja regulaarsevaba Markdowni mootori väljalaskmine
date: 2026-12-06T12:00:00Z
---

# WebC SSG ja regulaarsevaba Markdowni mootori väljalaskmine

Täna tutvustame ametlikult `@webc.site/site` staatiliste veebisaitide klastri mootorit ning isearendatud regulaarsevaba seisundimasina Markdowni / MathML renderdamise töövoo.

## Käesolev arhitektuuri uuendus

- Deklaratiivne `site.nt` konfiguratsioon juhib mitmekeelse staatilise HTML-i koostamist, keele vahetuse tugilehti (`< 1.5KB`) ning Sitemapi / RSS-i väljundit
- Tähtedepõhine seisundimasin tõlgendab CommonMarki, GFM-i tabeleid, ülesannete loendeid, GitHubi hoiatusi ning tuvastab `$...$` / `$$...$$` valemid
- Genereerib automaatselt kogu RealFaviconi ikoonide komplekti (`.favicon.hash` vahemälu väldib korduvat rasterdamist) ning `history.csv` põhjal mitmekeelseid erikanalite RSS-i tellimusi
- Reageeriv ülemine navigatsioonikomponent `ui/Side` ja `ui/NavMenu`, mis toetab nii SEO otse väljastatavaid linke kui ka mobiilseadmete liigutussõrme sahtelimenüü interaktsiooni
