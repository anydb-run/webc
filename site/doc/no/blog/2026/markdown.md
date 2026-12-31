---
date: 2026-12-02T10:00:00Z
tag: #markdown #math
---

# Nullregulær tilstandsautomat for Markdown og MathML ved behov

For å kontrollere pakkestørrelsen ved første lasting og eliminere tilbakeføringskostnaden ved komplekse regulære uttrykk, implementerer vi i `ui/markdown` parsing utelukkende med en tilstandsautomat basert på tegnkoder, og laster `ui/math` forsinket og bare ved behov når formler foreligger.

## Kjernepipelinen

1. Skanning av første linje og fjerning av Frontmatter-nøkkel/verdi-par, med bevaring av originalt dokumenttittel og datametadata
2. Blokkbasert tilstandsautomat gjenkjenner overskrifter, GFM-tabeller, oppgavelister, GitHub Alert og `$$...$$`-formelblokker
3. Inlinjeskanning gjenkjenner backtick-kode, lenker, fremheving og `$...$`-inlinjeformler, og skriver ut `has_math`-merket
4. Etter å ha renset og filtrert farlige tagger og protokollegenskaper for XSS, kan du ved behov importere `ui/math` for å laste dynamisk inn regnearkstilen for `18s` (kan konfigureres i `math.font` i `site.nt`)
