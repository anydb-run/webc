# Penganalisis Markdown mesin keadaan tanpa ungkapan regular

Penganalisis CommonMark / GFM / Frontmatter / Math Markdown dan pengkompil HTML yang dilaksanakan menggunakan mesin keadaan JS tulen, dengan kod penganalisisan teras bebas ungkapan regular. Penapis keselamatan HTML isomorfik terbina dalam dan import dinamik `ui/math` mengikut keperluan untuk memaparkan formula.

## Penggunaan

```js
import render, { mdBrief, mdOptions, parse, toHtml } from '@webc.site/ui/markdown.js'

const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

const ast = parse(md_text)
const opt = mdOptions().setStripH1(true).setPrefix('/zh/')
const sync_res = toHtml(md_text, opt)
const [h1_title, body] = mdBrief(md_text)
```

`render(md_text, opt)` dan `toHtml(md_text, opt)` berkongsi pilihan paparan yang sama. Setiap panggilan `mdOptions()` mencipta instans yang berasingan.

- `setBreaks`, `setStripH1`, `setHeadingIds`, dan `setExtBlank` masing-masing mengawal pemutusan baris, pembuangan tajuk H1, penjanaan ID tajuk, dan pembukaan pautan luar dalam tetingkap baharu.
- `setPrefix(href_prefix, src_prefix = '')` menetapkan awalan pautan dan sumber serentak. Apabila awalan sumber kosong, awalan pautan akan digunakan semula.
- `setHrefResolve(resolve)` menetapkan fungsi penyelesaian pautan tersuai dengan tandatangan `resolve(raw, is_img)`, di mana `is_img` membezakan alamat imej. Jika nilai yang dikembalikan bukan rentetan kosong, ia akan diutamakan; jika nilai kosong, ia akan beralih kepada gabungan awalan.
- `setMathRender(render)` menyuntik fungsi paparan rumus dengan tandatangan `render(tex, display)`, di mana `display` bermaksud benar untuk memaparkan rumus blok. Jika ditinggalkan, MathML lalai akan dikembalikan.
- `setMathFont(url)` menentukan helaian gaya fon yang dimuatkan semasa paparan asinkron; rentetan kosong akan mematikan pemuatan.
- `parse(md_text = '')` mengembalikan AST blok, `meta`, dan `has_math`. `mdBrief(md_text = '')` mengembalikan `[title, body, meta]`. `render(md_text = '', opt?)` dan `toHtml(md_text = '', opt?)` mengembalikan `{ html, title, desc, toc_li, meta, has_math }`.

## Ciri-ciri

- Mesin keadaan berasaskan aksara tulen tanpa ungkapan regular, serasi dengan pelayar, Node dan Bun
- Menyokong Frontmatter (hanya mengiktiraf `tag`, `date`, `author`, `publish`, semuanya boleh diabaikan; `tag` menyokong format `#a #b` atau format senarai; halaman yang ditanda sebagai `publish: false` akan dipratonton sebagai draf dalam mod pembangunan dan dilangkau semasa binaan penerbitan; tajuk hanya mengambil H1 pertama), jadul GFM, kotak semak tugas, blok petikan GitHub Alert, jangkar tajuk TOC
- Penapis XSS mesin keadaan isomorfik terbina dalam (menyekat `javascript:`, `vbscript:`, `data:` bukan imej, serta tag/kejadian berbahaya)
- Secara automatik membezakan antara harga `$100` dengan formula dalam baris `$E=mc^2$` / `$$...$$`, dan mengimport `../math/_.js` secara dinamik mengikut keperluan
