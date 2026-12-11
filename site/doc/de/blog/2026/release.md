---
title: Veröffentlichung von WebC SSG und der Zero-Regex-Markdown-Engine
date: 2026-12-06T12:00:00Z
---

# Veröffentlichung von WebC SSG und der Zero-Regex-Markdown-Engine

Heute führen wir offiziell die Static-Site-Group-Engine `@webc.site/site` und unsere selbst entwickelte Zero-Regex-State-Machine für die Markdown-/MathML-Rendering-Pipeline ein.

## Dieses Architektur-Upgrade

- Die deklarative `site.nt`-Konfiguration steuert den Aufbau mehrsprachiger statischer HTML-Seiten, Sprachweiterleitungs-Stubseiten (`< 1.5KB`) sowie die Ausgabe von Sitemap / RSS.
- Eine reine Zeichen-State-Machine parst CommonMark, GFM-Tabellen, Aufgabenlisten, GitHub Alert sowie die Formelerkennung für `$...$` / `$$...$$`.
- Automatische Generierung des vollständigen RealFavicon-Icon-Sets (`.favicon.hash`-Cache überspringt wiederholte Rasterisierung) und mehrsprachige, kanalbasierte RSS-Abonnements auf Basis von `history.csv`.
- Responsive Top-Navigationskomponenten `ui/Side` und `ui/NavMenu`, die sowohl SEO-Direktlinks als auch gestenbasierte Drawer-Interaktionen auf Mobilgeräten berücksichtigen.
