---
date: 2026-12-02T10:00:00Z
tag: #markdown #math
---

# Oblikovanje Markdowna s stanjskim strojem brez regularnih izrazov in MathML po potrebi

Da bi omejili velikost prvega zaslonskega paketa in odpravili stroške vračanja pri zapletenih regularnih izrazih, smo v `ui/markdown` razčlenjevanje v celoti izvedli s koda-znakovnim stanjskim strojem in ob prisotnosti formul po potrebi zakasneno naložili `ui/math`.

## Glavni procesni tok

1. Skeniranje prve vrstice in ločevanje parov ključ–vrednost iz Frontmatterja, pri čemer ohranimo naslov in metapodatke o datumu izvirnega dokumenta
2. Stanjski stroj na ravni blokov prepozna naslove, tabele GFM, sezname opravil, opozorila GitHub in bloke formul `$$...$$`
3. Skeniranje na ravni vrstice prepozna kode v spuščenih narekovajih, povezave, poudarke in formule `$...$` v vrsticah ter izpiše oznako `has_math`
4. Po varnem čiščenju in filtriranju nevarnih oznak ter protokolnih lastnosti zaradi preprečevanja XSS po potrebi uvozi `ui/math` in dinamično naloži preglednico slogov matematične pisave `18s` (konfigurira se lahko prek `math.font` v `site.nt`)
