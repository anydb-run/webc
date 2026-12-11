---
title: WebC SSG ir nulinės reguliariosios išraiškos Markdown variklio išleidimas
date: 2026-12-06T12:00:00Z
---

# WebC SSG ir nulinės reguliariosios išraiškos Markdown variklio išleidimas

Šiandien oficialiai pristatome `@webc.site/site` statinių svetainių grupių variklį ir mūsų pačių sukurtą nulinės reguliariosios išraiškos būsenos mašinos Markdown / MathML atvaizdavimo procesą.

## Šis architektūros atnaujinimas

- Declaratyvi `site.nt` konfigūracija valdo kelių kalbų statinio HTML kūrimą, kalbų persijungimo pradžios puslapius (`< 1.5KB`) bei Sitemap / RSS išvestį
- Grynai simbolinė būsenos mašina analizuoja CommonMark, GFM lenteles, užduočių sąrašus, GitHub Alert ir `$...$` / `$$...$$` formulių aptikimą
- Automatiškai generuojami visų RealFavicon piktogramų rinkiniai (`.favicon.hash` talpykla praleidžia pakartotinį rastravimą) ir kelių kalbų RSS prenumeratos pagal kanalus, remiantis `history.csv`
- Reaktyvūs viršutinės navigacijos komponentai `ui/Side` ir `ui/NavMenu`, užtikrinantys tiesioginę SEO nuorodų išvestį ir mobiliųjų įrenginių gestais valdomą stalčiaus sąveiką
