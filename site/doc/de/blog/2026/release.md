---
title: Veröffentlichung von WebC SSG und dem Zero-Regex-Markdown-Engine
date: 2026-12-06T12:00:00Z
---

# Veröffentlichung von WebC SSG und dem Zero-Regex-Markdown-Engine

Heute führen wir offiziell die statische Website-Gruppen-Engine `@webc.site/site` sowie unsere selbst entwickelte Markdown-/MathML-Rendering-Pipeline auf Basis einer Zero-Regex-Zustandsmaschine ein.

## Dieses Architektur-Upgrade

- Die deklarative `site.nt`-Konfiguration steuert die Erstellung mehrsprachiger statischer HTML-Seiten, Sprung-Stub-Seiten für Sprachwechsel (< 1,5 KB) sowie die Ausgabe von Sitemaps und RSS-Feeds.
- Eine rein zeichenbasierte Zustandsmaschine parst CommonMark, GFM-Tabellen, Aufgabenlisten, GitHub-Alerts sowie Formelerkennungen in `$...$` und `$$...$$`.
- Automatische Generierung des vollständigen RealFavicon-Sets (Wiederholte Rasterung wird durch die `.favicon.hash`-Zwischenspeicherung vermieden) sowie mehrsprachige, kanalgetrennte RSS-Abonnements auf Basis von `history.csv`.
- Responsive Top-Navigation-Komponenten `ui/Side` und `ui/NavMenu`, die sowohl direkte SEO-Links als auch gestengesteuerte Schubladeninteraktionen auf Mobilgeräten unterstützen.
