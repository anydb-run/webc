---
title: WebC SSG va nol regulyarli Markdown mexanizmi ishga tushirildi
date: 2026-12-06T12:00:00Z
---

# WebC SSG va nol regulyarli Markdown mexanizmi ishga tushirildi

Bugun biz `@webc.site/site` statik sayt klasteri mexanizmini hamda o‘zimiz ishlab chiqqan nol regulyarli holatlar mashinasi asosidagi Markdown / MathML renderlash konveyerini rasman taqdim etamiz.

## Ushbu arxitektura yangilanishi

- Deklarativ `site.nt` konfiguratsiyasi ko‘p tilli statik HTML qurilishini, tildan timga o‘tish uchun stub-sahifalarni (`< 1.5KB`) hamda Sitemap / RSS chiqishini boshqaradi
- Sof belgilar holatlar mashinasi CommonMark, GFM jadvallari, vazifalar ro‘yxatlari, GitHub Alert hamda `$...$` / `$$...$$` formulalarini aniqlashni tahlil qiladi
- RealFavicon’ning to‘liq ikonka to‘plamini avtomatik yaratadi (`.favicon.hash` keshi takroriy rasterlashtirishni o‘tkazib yuboradi), shuningdek `history.csv` asosida ko‘p tilli kanallar bo‘yicha RSS obunalarini hosil qiladi
- Responsive yuqori navigatsiya komponentlari `ui/Side` va `ui/NavMenu` SEO uchun bevosita chiqariladigan havolalar hamda mobil qurilmalarda ishora bilan ochiladigan yashirin menyu interfeysini birgalikda qo‘llab-quvvatlaydi
