---
date: 2026-12-02T10:00:00Z
tag: #markdown #math
---

# Návrh Markdownu so stavovým automatom bez regulárnych výrazov a MathML na požiadanie

Aby sme obmedzili veľkosť balíka prvej obrazovky a eliminovali náklady spätného chodu zložitých regulárnych výrazov, v `ui/markdown` implementovali sme parser založený výlučne na stavovom automate s kódmi znakov a v prípade výskytu vzorcov na požiadanie oneskorene načítavame `ui/math`.

## Hlavný spracovateľský reťazec

1. Prehľadávanie prvého riadku a odstránenie párov kľúč–hodnota z Frontmatteru, pričom sa zachovávajú pôvodný názov dokumentu a metadáta dátumu
2. Blokovo-stavový automat rozpoznáva nadpisy, tabuľky GFM, zoznamy úloh, upozornenia GitHub a bloky vzorcov `$$...$$`
3. Vnútroriadkové skenovanie rozpoznáva kód v spätných úvodzovkách, odkazy, zvýraznenia a vnútroriadkové vzorce `$...$` a generuje označenie `has_math`
4. Po bezpečnostnom odfiltrovaní nebezpečných tagov a atribútov protokolov v rámci ochrany proti XSS podľa potreby importujte `ui/math` a dynamicky načítajte tabuľku štýlov matematického písma `18s` (možno nakonfigurovať v `math.font` v súbore `site.nt`)
