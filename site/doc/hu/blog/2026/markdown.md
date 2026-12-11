---
title: Regex-mentes állapotgép Markdown és igény szerinti MathML tervezés
date: 2026-12-02T10:00:00Z
---

# Regex-mentes állapotgép Markdown és igény szerinti MathML tervezés

Az első képernyő csomagméretének kontrollálása és a bonyolult regexek visszalépéses kiértékelésének költségeinek kiküszöbölése érdekében az `ui/markdown` modulban teljesen karakterkód-alapú állapotgéppel valósítottuk meg az elemzést, és a képletek jelenléte esetén igény szerinti késleltetett betöltéssel hozzáférünk az `ui/math` modulhoz.

## Fő feldolgozási folyamat

1. Első sor beolvasása és a Frontmatter kulcs-érték párok leválasztása, az eredeti dokumentum címének és dátum-metaadatainak megőrzésével
2. A blokk szintű állapotgép felismeri a címeket, a GFM-táblázatokat, a feladatlistákat, a GitHub Alert blokkokat és a `$$...$$` képletblokkokat
3. A soron belüli beolvasás felismeri a backtick-kódrészeket, a hivatkozásokat, a kiemeléseket és a `$...$` soron belüli képleteket, valamint kiírja a `has_math` jelölést
4. Az XSS-biztonsági tisztítás a veszélyes címkék és protokollattribútumok kiszűrése után igény szerinti `ui/math` modul és önállóan üzemeltetett `math.woff2` betűtípus bevonását valósítja meg
