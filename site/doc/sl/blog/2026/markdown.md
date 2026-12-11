---
Oblikovanje Markdowna s stanjskim strojem brez regularnih izrazov in MathML po potrebi
date: 2026-12-02T10:00:00Z
---

# Oblikovanje Markdowna s stanjskim strojem brez regularnih izrazov in MathML po potrebi

Da bi omejili velikost prvega zaslonskega paketa in odpravili stroške vračanja pri zapletenih regularnih izrazih, smo v `ui/markdown` razčlenjevanje v celoti izvedli s koda-znakovnim stanjskim strojem in ob prisotnosti formul po potrebi zakasneno naložili `ui/math`.

## Glavni procesni tok

1. Skeniranje prve vrstice in ločevanje parov ključ–vrednost iz Frontmatterja, pri čemer ohranimo naslov in metapodatke o datumu izvirnega dokumenta
2. Stanjski stroj na ravni blokov prepozna naslove, tabele GFM, sezname opravil, opozorila GitHub in bloke formul `$$...$$`
3. Skeniranje na ravni vrstice prepozna kode v spuščenih narekovajih, povezave, poudarke in formule `$...$` v vrsticah ter izpiše oznako `has_math`
4. Po varnostnem čiščenju XSS, ki filtrira nevarne oznake in lastnosti protokolov, po potrebi vključimo `ui/math` ter samostojno gostovano pisavo `math.woff2`
