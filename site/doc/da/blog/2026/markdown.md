---
date: 2026-12-02T10:00:00Z
tag: #markdown #math
---

# Design af Markdown med regulærudtryksfri tilstandsmaskine og MathML efter behov

For at begrænse pakkestørrelsen på første skærm undgå backtracking-omkostninger ved komplekse regulære udtryk, er parsingen i `ui/markdown` implementeret udelukkende som en tilstandsmaskine baseret på tegnkoder, og `ui/math` indlæses forsinket, når formler er til stede.

## Kerneforløb

1. Scanning af første linje og fjernelse af frontmatter-nøgle-værdi-par; dokumentets titel og datometadata bevares
2. Blokvis tilstandsmaskine genkender overskrifter, GFM-tabeller, opgavelister, GitHub-alerts og `$$...$$`-formelblokke
3. Inline-scan genkender backtick-kode, links, fremhævning og `$...$`-inline-formler og udgiver `has_math`-markeringen
4. Efter at have renset og filtreret farlige tags og protokolleegenskaber mod XSS kan du efter behov importere `ui/math` for dynamisk at indlæse regnearkstilbladet for `18s`-matematikskriftstypen (kan konfigureres via `math.font` i `site.nt`)
