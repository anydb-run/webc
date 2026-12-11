---
Bez regulāro izteiksmju stāvokļu automāta Markdown un pēc pieprasījuma MathML dizains
date: 2026-12-02T10:00:00Z
---

# Bez regulāro izteiksmju stāvokļu automāta Markdown un pēc pieprasījuma MathML dizains

Lai kontrolētu sākotnējā ekrāna pakotnes apjomu un novērstu sarežģītu regulāro izteiksmju atpakaļēšanas izmaksas, `ui/markdown` moduļā mēs pilnībā izmantojam uz rakstzīmes kodiem balstītu stāvokļu automātu analīzei un, ja dokumentā ir formulas, pēc pieprasījuma aizkavēti ielādējam `ui/math`.

## Galvenā apstrādes līnija

1. Pirmās rindas skenēšana un Frontmatter atslēgu–vērtību pāru noņemšana, saglabājot oriģinālā dokumenta virsrakstu un datuma metadatus
2. Bloku līmeņa stāvokļu automāts atpazīst virsrakstus, GFM tabulas, uzdevumu sarakstus, GitHub Alert brīdinājumus un `$$...$$` formulu blokus
3. Rindas iekšējā skenēšana atpazīst ar pāreizēm ietvertus kodu fragmentus, saites, uzsvarus un `$...$` rindas iekšējās formulas un ģenerē `has_math` marķieri
4. Pēc XSS drošības tīrīšanas, filtrējot bīstamos tagus un protokola atribūtus, pēc pieprasījuma tiek ieviests `ui/math` un pašmitinātais `math.woff2` fonts
