# Parser Markdown mesin status tanpa regex

Parser dan kompiler HTML CommonMark / GFM / Frontmatter / Math Markdown yang diimplementasikan dengan mesin status JS murni; kode parsing intinya tanpa regex, dilengkapi filter keamanan HTML isomorfik bawaan serta impor dinamis `ui/math` untuk merender rumus sesuai kebutuhan.

## Penggunaan

```js
import render, { mdBrief, mdOptions, parse, toHtml } from '@webc.site/ui/markdown.js'

const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

const ast = parse(md_text)
const opt = mdOptions().setStripH1(true).setPrefix('/zh/')
const sync_res = toHtml(md_text, opt)
const [h1_title, body] = mdBrief(md_text)
```

`render(md_text, opt)` dan `toHtml(md_text, opt)` berbagi opsi render yang sama. Setiap pemanggilan `mdOptions()` membuat instans independen.

- `setBreaks`, `setStripH1`, `setHeadingIds`, dan `setExtBlank` masing-masing mengontrol pemutusan baris, penghapusan heading tingkat 1, pembuatan ID heading, dan pembukaan tautan eksternal di jendela baru.
- `setPrefix(href_prefix, src_prefix = '')` mengatur awalan tautan dan sumber daya sekaligus. Jika awalan sumber daya kosong, awalan tautan akan digunakan kembali.
- `setHrefResolve(resolve)` mengatur fungsi resolusi tautan kustom dengan tanda tangan `resolve(raw, is_img)`, di mana `is_img` membedakan alamat gambar. Jika yang dikembalikan adalah string nonkosong, nilai tersebut diprioritaskan; jika nilainya kosong, akan kembali ke penggabungan awalan.
- `setMathRender(render)` menyuntikkan fungsi render rumus dengan tanda tangan `render(tex, display)`, di mana `display` bernilai true saat merender rumus blok. Jika dihilangkan, akan mengembalikan MathML default.
- `setMathFont(url)` menentukan lembar gaya font yang dimuat saat render asinkron. String kosong akan menonaktifkan pemuatan.
- `parse(md_text = '')` mengembalikan AST blok, `meta`, dan `has_math`. `mdBrief(md_text = '')` mengembalikan `[title, body, meta]`. `render(md_text = '', opt?)` dan `toHtml(md_text = '', opt?)` mengembalikan `{ html, title, desc, toc_li, meta, has_math }`.

## Fitur

- Mesin status karakter murni tanpa regex, kompatibel dengan browser, Node, dan Bun
- Mendukung Frontmatter (hanya mengenali `tag`, `date`, `author`, `publish`, semuanya opsional; `tag` mendukung penulisan `#a #b` atau daftar; halaman bertanda `publish: false` dipreview sebagai draf dalam mode pengembangan, dilewati pada build penerbitan; judul hanya mengambil H1 pertama), tabel GFM, kotak centang tugas, blok kutipan GitHub Alert, anchor judul TOC
- Filter XSS mesin status isomorfik bawaan (memblokir `javascript:`, `vbscript:`, `data:` non-gambar, serta tag/event berbahaya)
- Otomatis membedakan harga `$100` dengan rumus inline `$E=mc^2$` / `$$...$$`, mengimpor `../math/_.js` secara dinamis sesuai kebutuhan
