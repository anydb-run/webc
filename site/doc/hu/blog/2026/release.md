---
title: A WebC SSG és a regexmentes Markdown-motor megjelenése
date: 2026-12-06T12:00:00Z
---

# A WebC SSG és a regexmentes Markdown-motor megjelenése

Ma hivatalosan bevezetjük az `@webc.site/site` statikus webhelycsoport-motort és a saját fejlesztésű, regexmentes állapotgépen alapuló Markdown- és MathML-megjelenítési pipeline-t.

## A jelenlegi architektúra-frissítés

- Deklaratív `site.nt`-konfigurációvezérelt többnyelvű statikus HTML-összerkesztés, nyelvváltó stub oldalak (`< 1.5KB`), valamint Sitemap- és RSS-kimenet
- Tisztán karakteralapú állapotgép feldolgozza a CommonMarkot, a GFM-táblázatokat, a feladatlistákat, a GitHub Alert blokkokat, valamint felismeri a `$...$` és `$$...$$` képleteket
- Automatikus RealFavicon-teljes ikonkészlet-generálás (a `.favicon.hash` gyorsítótár megkerüli az ismételt raszterizálást), valamint a `history.csv` alapján többnyelvű, csatornákra bontott RSS-előfizetések
- Reszponzív felső navigációs komponensek, az `ui/Side` és az `ui/NavMenu`, amelyek egyszerre biztosítják a SEO-hoz közvetlenül kiszolgált linkeket és az érintőképernyős eszközök kézmozdulaton alapuló fióksávos interakcióját
