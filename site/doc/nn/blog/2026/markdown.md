---
date: 2026-12-02T10:00:00Z
tag: #markdown #math
---

# Markdown med nollregulær tilstandsautomat og MathML ved behov

For å halde pakkestorleiken på første skjem under kontroll og fjerne overheaden frå tilbakeføring i komplekse regulære uttrykk, har vi i `ui/markdown` implementert analysen fullt ut basert på ein teiknkodetilstandsautomat. Når det finst formlar, lastar vi `ui/math` forsinka ved behov.

## Kjerneverkseflyt

1. Skanning av første rad og fjerning av nøkkel–verdi-par i frontmatter, medan tittelen og datametaen i originaldokumentet blir haldne att
2. Ein tilstandsautomat på blokkenivå identifiserer overskrifter, GFM-tabellar, oppgåvelistar, GitHub Alert-blokker og formlarblockar mellom `$$...$$`
3. Skanning på radnivå identifiserer backtick-kode, lenkjer, uthevingar og inline-formlar mellom `$...$`, og legg ut merket `has_math`
4. Etter at farlege taggar og protokolleigenskapar er reingjorde og filtrerte for XSS-sikkerheit, kan ein ved behov importere `ui/math` for å laste dynamisk inn stilarket for `18s`-matematikkfonten (kan konfigurerast i `math.font` i `site.nt`)
