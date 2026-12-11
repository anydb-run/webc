---
title: Desain Markdown dengan Mesin Status Tanpa Regex dan MathML Sesuai Kebutuhan
date: 2026-12-02T10:00:00Z
---

# Desain Markdown dengan Mesin Status Tanpa Regex dan MathML Sesuai Kebutuhan

Untuk mengendalikan ukuran bundel layar awal dan menghilangkan overhead backtracking dari regex yang kompleks, kami mengimplementasikan parsing sepenuhnya berbasis mesin status kode karakter di `ui/markdown`, serta memuat `ui/math` secara tertunda sesuai kebutuhan saat terdapat rumus.

## Pipeline Inti

1. Pemindaian baris pertama dan pelepasan pasangan kunci-nilai Frontmatter, dengan tetap mempertahankan metadata judul dan tanggal dokumen asli
2. Mesin status tingkat blok mengenali judul, tabel GFM, daftar tugas, GitHub Alert, dan blok rumus `$$...$$`
3. Pemindaian inline mengenali kode dalam backtick, tautan, penekanan, dan rumus inline `$...$`, serta menghasilkan penanda `has_math`
4. Setelah sanitasi keamanan XSS menyaring tag berbahaya dan atribut protokol, `ui/math` dan font `math.woff2` yang dihosting sendiri diimpor sesuai kebutuhan
