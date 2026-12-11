---
title: Be reguliariųjų išraiškų Markdown būsenų mašina ir MathML pagal poreikį
date: 2026-12-02T10:00:00Z
---

# Be reguliariųjų išraiškų Markdown būsenų mašina ir MathML pagal poreikį

Siekiant suvaldyti pirmojo ekrano paketo dydį ir pašalinti sudėtingų reguliariųjų išraiškų grįžtamojo žingsniavimo sąnaudas, `ui/markdown` modulyje analizavimą įgyvendinome visiškai remdamiesi simbolių kodais veikiančia būsenų mašina, o esant formulių – pagal poreikį atidėliojame `ui/math` įkėlimą.

## Pagrindinis apdorojimo konvejeris

1. Pirmosios eilutės nuskaitymas ir Frontmatter raktų bei reikšmių atskyrimas, išsaugant pradinio dokumento pavadinimą bei datos metaduomenis
2. Blokų lygmens būsenų mašina atpažįsta antraštes, GFM lenteles, užduočių sąrašus, GitHub Alert pranešimus ir formulių blokus `$$...$$`
3. Eilutės lygmens nuskaitymas atpažįsta atvirkštinėmis kabutėmis apjuostą kodą, nuorodas, paryškinimus ir eilutės viduje esančias formules `$...$`, taip pat sugeneruoja žymenį `has_math`
4. XSS saugumo valymui atlikus pavojingų žymenių ir protokolinių atributų filtravimą, pagal poreikį įkeliami `ui/math` modulis bei savarankiškai talpinamas šriftas `math.woff2`
