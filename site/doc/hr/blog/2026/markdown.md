---
date: 2026-12-02T10:00:00Z
tag: #markdown #math
---

# Dizajn Markdowna sa staničnim automatima bez regularnih izraza i MathML po zahtjevu

Kako bismo kontrolirali veličinu paketa za početni prikaz i uklonili troškove povratnog praćenja složenih regularnih izraza, u `ui/markdown` smo implementirali parsiranje potpuno na temelju staničnog automata s kodovima znakova, a `ui/math` se po zahtjevu odgodo učitava kada postoje formule.

## Glavni procesni lanac

1. Skeniranje prvog retka i izdvajanje ključeva i vrijednosti iz Frontmattera, uz očuvanje naslova izvornog dokumenta i metapodataka o datumu
2. Stanični automat na razini blokova prepoznaje naslove, GFM tablice, popise zadataka, GitHub upozorenja i blokove formula `$$...$$`
3. Unutarredno skeniranje prepoznaje kod u backtickovima, poveznice, isticanje i unutarredne formule `$...$`, te izbacuje oznaku `has_math`
4. Nakon sigurnog čišćenja i filtriranja opasnih oznaka te protokolnih atributa radi zaštite od XSS-a, prema potrebi uvesti `ui/math` za dinamičko učitavanje tablice stilova matematičkog fonta `18s` (može se konfigurirati putem `math.font` u `site.nt`)
