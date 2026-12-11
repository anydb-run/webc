---
title: Reka Bentuk Mesin Negeri Tanpa Reguler untuk Markdown dan MathML Atas Permintaan
date: 2026-12-02T10:00:00Z
---

# Reka Bentuk Mesin Negeri Tanpa Reguler untuk Markdown dan MathML Atas Permintaan

Untuk mengawal saiz pek skrin pertama dan menghapuskan kos semakan semula regulasi yang kompleks, kami melaksanakan penghuraian sepenuhnya berasaskan mesin negeri kod aksara dalam `ui/markdown`, dan memuatkan `ui/math` secara tangguh atas permintaan apabila terdapat formula.

## Saluran Paip Teras

1. Imbasan baris pertama dan pengasingan pasangan kunci-nilai Frontmatter, mengekalkan metadata tajuk dan tarikh dokumen asal
2. Mesin negeri peringkat blok mengenal pasti tajuk, jadual GFM, senarai tugasan, GitHub Alert dan blok formula `$$...$$`
3. Imbasan dalam baris mengenal pasti kod backtick, pautan, penekanan dan formula dalam baris `$...$`, serta mengeluarkan penanda `has_math`
4. Setelah pembersihan keselamatan XSS menapis tag berbahaya dan atribut protokol, `ui/math` dan fon `math.woff2` yang dihoskan sendiri diperkenalkan atas permintaan
