---
title: WebC SSG en de regex-vrije Markdown-engine gelanceerd
date: 2026-12-06T12:00:00Z
---

# WebC SSG en de regex-vrije Markdown-engine gelanceerd

Vandaag introduceren we officieel de `@webc.site/site`-engine voor statische websites en onze eigen regex-vrije state-machine voor het renderen van Markdown / MathML.

## Deze architectuurupgrade

- Declaratieve `site.nt`-configuratie die de bouw van meertalige statische HTML stuurt, stub-pagina's voor taalswitches (`< 1.5KB`) en de uitvoer van Sitemaps / RSS
- Een pure, op tekens gebaseerde state-machine die CommonMark, GFM-tabellen, takenlijsten, GitHub Alerts en `$...$` / `$$...$$`-formules parseert en detecteert
- Automatische generatie van de volledige RealFavicon-set (`.favicon.hash`-cache slaat herhaalde rasterisatie over) en meertalige, per kanaal gesplitste RSS-feeds op basis van `history.csv`
- Responsieve topnavigatiecomponenten `ui/Side` en `ui/NavMenu`, die zowel directe SEO-links als mobiele swipe-menu-interacties ondersteunen
