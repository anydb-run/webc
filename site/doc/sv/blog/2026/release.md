---
title: Lansering av WebC SSG och noll-reguljära Markdown-motorn
date: 2026-12-06T12:00:00Z
---

# Lansering av WebC SSG och noll-reguljära Markdown-motorn

Idag introducerar vi officiellt den statiska webbplatsmotorn `@webc.site/site` samt vår egenutvecklade, noll-reguljära tillståndsmaskinbaserade renderingspipeline för Markdown/MathML.

## Denna arkitekturuppgradering

- Den deklarativa `site.nt`-konfigurationen driver byggning av flerspråkig statisk HTML, stubbsidor för språkbyte (`< 1.5KB`) samt Sitemap/RSS-export
- En ren teckenbaserad tillståndsmaskin tolkar CommonMark, GFM-tabeller, att-göra-listor, GitHub Alert samt formeldetektion av `$...$` / `$$...$$`
- Automatisk generering av hela RealFavicon-ikonuppsättningen (`.favicon.hash`-cachen hoppar över upprepad rasterisering) samt flerspråkiga, kanaluppdelade RSS-prenumerationer baserade på `history.csv`
- Responsiva toppnavigeringskomponenter `ui/Side` och `ui/NavMenu` som kombinerar SEO-optimerade länkar direkt med gesterstyrd menyinteraktion på mobila enheter
