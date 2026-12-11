---
title: WebC SSG and Zero-Regex Markdown Engine Release
date: 2026-12-06T12:00:00Z
---

# WebC SSG and Zero-Regex Markdown Engine Release

Today we officially introduce the `@webc.site/site` static site cluster engine and our in-house zero-regex state-machine Markdown / MathML rendering pipeline.

## This Architecture Upgrade

- Declarative `site.nt` config driving multi-language static HTML builds, language redirect stub pages (`< 1.5KB`), and Sitemap / RSS output
- Pure character state machine parsing CommonMark, GFM tables, task lists, GitHub Alerts, and `$...$` / `$$...$$` formula detection
- Auto-generated RealFavicon full icon set (`.favicon.hash` cache skips duplicate rasterization) and multi-language per-channel RSS feeds based on `history.csv`
- Responsive top nav components `ui/Side` and `ui/NavMenu`, balancing SEO direct-output links with mobile gesture drawer interactions
