---
date: 2026-12-02T10:00:00Z
tag: #markdown #math
---

# Designul Markdown al mașinii de stări fără reguli regulate și al MathML la cerere

Pentru a controla dimensiunea pachetului de încărcare inițială și a elimina costul de backtracking al regulilor regulate complexe, am implementat parsarea în `ui/markdown` exclusiv pe baza unei mașini de stări bazate pe coduri de caractere, iar la prezența formulelor, încărcăm întârziat la cerere `ui/math`.

## Pipeline-ul central

1. Scanarea primei linii și extragerea perechilor cheie-valoare din Frontmatter, păstrând titlul documentului original și metadatele de dată
2. Mașina de stări la nivel de bloc identifică titlurile, tabelele GFM, listele de sarcini, alertele GitHub și blocurile de formule `$$...$$`
3. Scanarea la nivel de rând identifică codul delimitat cu backtick-uri, linkurile, textul evidențiat și formulele inline `$...$`, și generează markerul `has_math`
4. După curățarea și filtrarea sigură a etichetelor periculoase și a atributelor de protocol în contextul XSS, importați opțional `ui/math` pentru a încărca dinamic foaia de stil pentru fontul matematic `18s` (configurabilă prin `math.font` în `site.nt`)
