---
title: Projektimi i Markdown-it me makinë gjendjesh pa regjulare dhe i MathML-it sipas nevojës
date: 2026-12-02T10:00:00Z
---

# Projektimi i Markdown-it me makinë gjendjesh pa regjulare dhe i MathML-it sipas nevojës

Për të kontrolluar madhësinë e paketës së ekranit fillestar dhe për të eliminuar koston e rikthimit nga regjulat e ndërparuara, në `ui/markdown` e implementuam analizimin tërësisht me anë të një makine gjendjesh bazuar në kode karakteresh, ndërsa, kur ekzistojnë formula, e ngarkojmë me vonesë dhe sipas nevojës `ui/math`.

## Flusi kryesor

1. Skanimi i rreshtit të parë dhe heqja e çifteve çelës-vlerë të Frontmatter-it, duke ruajtur titullin e dokumentit origjinal dhe meta-datat e datës
2. Makina gjendjesh në nivel blloku i njeh titujt, tabelat GFM, listat e detyrave, njoftimet GitHub Alert dhe blloqet e formulave `$$...$$`
3. Skanimi brenda rreshtit i njeh kodet me kllapa të kundërta, lidhjet, theksimet dhe format brenda rreshtit `$...$`, duke prodhuar shenjën `has_math`
4. Pas pastrimit të sigurisë kundër XSS për të filtruar etiketat e rrezikshme dhe atributet e protokollit, importohen sipas nevojës `ui/math` dhe shkronjat e mbajtura vetë `math.woff2`
