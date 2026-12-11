---
title: Design av Markdown med tillståndsmaskiner utan reguljära uttryck och on-demand MathML
date: 2026-12-02T10:00:00Z
---

# Design av Markdown med tillståndsmaskiner utan reguljära uttryck och on-demand MathML

För att kontrollera det initiala paketets storlek och eliminera backtracingskostnaden från komplexa reguljära uttryck bygger vi i `ui/markdown` hela parsingen på en teckenkodsbaserad tillståndsmaskin och laddar `ui/math` fördröjt vid behov när formler förekommer.

## Kärnpipeline

1. Skanning av första raden och borttagning av frontmatters nyckel–värde-par, med bevarande av dokumentets originaltitel och datummetadata
2. Tillståndsmaskin på blocknivå identifierar rubriker, GFM-tabeller, att-göra-listor, GitHub-alert och formelblock i `$$...$$`
3. Skanning på radnivå identifierar kod med bakåtvända anförtecken, länkar, betoningar och inline-formler i `$...$` samt skickar ut flaggan `has_math`
4. Efter XSS-säkerhetsrening som filtrerar farliga taggar och protokollattribut inkluderas `ui/math` och den självhostade teckensnittsfilen `math.woff2` vid behov
