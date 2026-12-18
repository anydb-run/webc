# Penganalisis Markdown mesin keadaan tanpa ungkapan regular

Penganalisis CommonMark / GFM / Frontmatter / Math Markdown dan pengkompil HTML yang dilaksanakan menggunakan mesin keadaan JS tulen, dengan kod penganalisisan teras bebas ungkapan regular. Penapis keselamatan HTML isomorfik terbina dalam dan import dinamik `ui/math` mengikut keperluan untuk memaparkan formula.

## Penggunaan

```js
import render, { mdBrief, parse, toHtml } from '@webc.site/ui/markdown.js'

// Paparan asinkron: ui/math dan fon WOFF2 hanya dimuatkan secara dinamik apabila formula matematik dikesan
const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

// Penganalisisan dan paparan sinkron
const ast = parse(md_text)
const sync_res = toHtml(md_text)
const [h1_title, body] = mdBrief(md_text)
```

## Ciri-ciri

- Mesin keadaan berasaskan aksara tulen tanpa ungkapan regular, serasi dengan pelayar, Node dan Bun
- Menyokong Frontmatter (hanya mengiktiraf `tag`, `date`, `author`, `publish`, semuanya boleh diabaikan; `tag: #a #b` atau format senarai, halaman `publish: false` terus dilewati semasa pembinaan, tajuk hanya mengambil H1 pertama), jadual GFM, kotak semak tugasan, blok petikan GitHub Alert, TOC penanda tautan tajuk
- Penapis XSS mesin keadaan isomorfik terbina dalam (menyekat `javascript:`, `vbscript:`, `data:` bukan imej, serta tag/kejadian berbahaya)
- Secara automatik membezakan antara harga `$100` dengan formula dalam baris `$E=mc^2$` / `$$...$$`, dan mengimport `../math/_.js` secara dinamik mengikut keperluan
