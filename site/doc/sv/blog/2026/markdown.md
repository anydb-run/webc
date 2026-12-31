---
date: 2026-12-02T10:00:00Z
tag: #markdown #math
---

# Design av Markdown med tillståndsmaskiner utan reguljära uttryck och on-demand MathML

För att kontrollera det initiala paketets storlek och eliminera backtracingskostnaden från komplexa reguljära uttryck bygger vi i `ui/markdown` hela parsingen på en teckenkodsbaserad tillståndsmaskin och laddar `ui/math` fördröjt vid behov när formler förekommer.

## Kärnpipeline

1. Skanning av första raden och borttagning av frontmatters nyckel–värde-par, med bevarande av dokumentets originaltitel och datummetadata
2. Tillståndsmaskin på blocknivå identifierar rubriker, GFM-tabeller, att-göra-listor, GitHub-alert och formelblock i `$$...$$`
3. Skanning på radnivå identifierar kod med bakåtvända anförtecken, länkar, betoningar och inline-formler i `$...$` samt skickar ut flaggan `has_math`
4. Efter att ha sanerat och filtrerat farliga taggar och protokollattribut för XSS, importera vid behov `ui/math` för att dynamiskt ladda `18s`-matematiktypsnittets stilblad (kan konfigureras via `math.font` i `site.nt`)
