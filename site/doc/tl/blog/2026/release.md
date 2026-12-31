---
date: 2026-12-06T12:00:00Z
tag: #ssg #markdown
---

# Paglabas ng WebC SSG at Zero-Regex Markdown Engine

Sa araw na ito, opisyal naming ipinakilala ang `@webc.site/site` static site cluster engine at ang sarili naming inunang zero-regex state machine para sa Markdown / MathML rendering pipeline.

## Pag-aarangkila ng Arkitektura

- Ang declarative na `site.nt` config ang nagpapatakbo sa pagbuo ng multilingual static HTML, mga stub page para sa paglipat ng wika (`< 1.5KB`), at output ng Sitemap / RSS
- Ang purong character-based state machine ang nag-a-parse sa CommonMark, GFM tables, task lists, GitHub Alerts, at detection ng `$...$` / `$$...$$` formulas
- awtomatikong bumuo ng kumpletong set ng mga icon para sa RealFavicon (i-cache ang buod ng mga icon, laktawan ang paulit-ulit na rasterization) at isang multi-language, channel-specific na RSS subscription batay sa `history.csv`
- Responsive na top navigation components na `ui/Side` at `ui/NavMenu`, na nagsasama ng SEO direct-out links at mobile gesture drawer interactions
