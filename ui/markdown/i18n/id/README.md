# Parser Markdown mesin status tanpa regex

Parser dan kompiler HTML CommonMark / GFM / Frontmatter / Math Markdown yang diimplementasikan dengan mesin status JS murni; kode parsing intinya tanpa regex, dilengkapi filter keamanan HTML isomorfik bawaan serta impor dinamis `ui/math` untuk merender rumus sesuai kebutuhan.

## Penggunaan

```js
import render, { mdBrief, parse, toHtml } from '@webc.site/ui/markdown.js'

// Perenderan asinkron: memuat ui/math dan font WOFF2 secara dinamis hanya saat rumus matematika terdeteksi
const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

// Parsing dan perenderan sinkron
const ast = parse(md_text)
const sync_res = toHtml(md_text)
const [h1_title, body] = mdBrief(md_text)
```

## Fitur

- Mesin status karakter murni tanpa regex, kompatibel dengan browser, Node, dan Bun
- Mendukung Frontmatter (hanya mengenali `tag`, `date`, `author`, `publish`, semuanya opsional; `tag: #a #b` atau format daftar, halaman dengan `publish: false` akan dilewati saat build, judul hanya mengambil H1 pertama), tabel GFM, kotak centang tugas, blok kutipan GitHub Alert, dan TOC dengan jangkar judul.
- Filter XSS mesin status isomorfik bawaan (memblokir `javascript:`, `vbscript:`, `data:` non-gambar, serta tag/event berbahaya)
- Otomatis membedakan harga `$100` dengan rumus inline `$E=mc^2$` / `$$...$$`, mengimpor `../math/_.js` secara dinamis sesuai kebutuhan
