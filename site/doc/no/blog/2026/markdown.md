---
title: Nullregulær tilstandsautomat for Markdown og MathML ved behov
date: 2026-12-02T10:00:00Z
---

# Nullregulær tilstandsautomat for Markdown og MathML ved behov

For å kontrollere pakkestørrelsen ved første lasting og eliminere tilbakeføringskostnaden ved komplekse regulære uttrykk, implementerer vi i `ui/markdown` parsing utelukkende med en tilstandsautomat basert på tegnkoder, og laster `ui/math` forsinket og bare ved behov når formler foreligger.

## Kjernepipelinen

1. Skanning av første linje og fjerning av Frontmatter-nøkkel/verdi-par, med bevaring av originalt dokumenttittel og datametadata
2. Blokkbasert tilstandsautomat gjenkjenner overskrifter, GFM-tabeller, oppgavelister, GitHub Alert og `$$...$$`-formelblokker
3. Inlinjeskanning gjenkjenner backtick-kode, lenker, fremheving og `$...$`-inlinjeformler, og skriver ut `has_math`-merket
4. Etter XSS-sikker rensetting som filtrerer farlige tagger og protokollattributter, hentes `ui/math` og den selvhostede `math.woff2`-skrifttypen ved behov
