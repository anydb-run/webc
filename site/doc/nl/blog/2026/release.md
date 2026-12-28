---
date: 2026-12-06T12:00:00Z
tag: #ssg #markdown
---

# WebC SSG en de regex-vrije Markdown-engine gelanceerd

Vandaag introduceren we officieel de `@webc.site/site`-engine voor statische websites en onze eigen regex-vrije state-machine voor het renderen van Markdown / MathML.

## Deze architectuurupgrade

- Declaratieve `site.nt`-configuratie die de bouw van meertalige statische HTML stuurt, stub-pagina's voor taalswitches (`< 1.5KB`) en de uitvoer van Sitemaps / RSS
- Een pure, op tekens gebaseerde state-machine die CommonMark, GFM-tabellen, takenlijsten, GitHub Alerts en `$...$` / `$$...$$`-formules parseert en detecteert
- Automatisch de volledige RealFavicon-icoonset genereren (icoonoverzicht in de cache opslaan en dubbele rasterisatie overslaan) en op basis van `history.csv` meertalige, per kanaal gescheiden RSS-feeds aanmaken
- Responsieve topnavigatiecomponenten `ui/Side` en `ui/NavMenu`, die zowel directe SEO-links als mobiele swipe-menu-interacties ondersteunen
