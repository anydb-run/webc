---
date: 2026-12-02T10:00:00Z
tag: #markdown #math
---

# Disenyo ng Zero-Regex State Machine Markdown at On-Demand MathML

Upang kontrolin ang laki ng first-screen package at alisin ang overhead ng backtracking mula sa kumplikadong regular expression, ganap naming ipinatupad ang parsing sa `ui/markdown` gamit ang isang character-code-based state machine, at on-demand na i-lazy-load ang `ui/math` kapag mayroong mga formula.

## Pangunahing Pipeline

1. Pag-scan sa unang linya at pag-alis ng mga key-value ng Frontmatter, habang pinapanatili ang orihinal na pamagat at metadata ng petsa ng dokumento
2. Pinagkakakilanlan ng block-level state machine ang mga heading, GFM table, task list, GitHub Alert, at `$$...$$` formula block
3. Ginagamit ang inline scan upang kilalanin ang mga backtick code, link, emphasis, at `$...$` inline formula, at nag-output ng `has_math` marker
4. Matapos i-sanitize at i-filter ang mga mapanganib na tag at protocol attribute para sa XSS, i-import ang `ui/math` ayon sa pangangailangan para sa dynamic na pag-load ng `18s` math font stylesheet (maaaring i-configure sa `math.font` ng `site.nt`)
