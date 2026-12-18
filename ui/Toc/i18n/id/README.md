# Navigasi kerangka isi artikel

Komponen kerangka isi yang melayang di sisi kanan, menggunakan kombinasi `Menu` dan `scrollSpy`, mendukung pemindaian otomatis judul ber-`id` dari kontainer artikel, penyorotan terhubung guliran, serta hidrasi langsung kerangka statis SSG.

## Contoh penggunaan

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// CSR: render pemindaian otomatis
const [setSource, setTitle, unmount] = Toc(aside, 'Daftar Isi', spyScan(article_el))

// SSG: hidrasi statis
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Parameter dan ekspor

- Ekspor default `Toc(dom, title, src, scroll_view = window, offset = 110)`: `src` bersifat tetap berupa array `[[id, label, level, el?], ...]`, sama dengan output `spyScan`, dan mengembalikan `[setSource, setTitle, unmount]`; jika perlu memindai dari kontainer, panggil `spyScan(container)` terlebih dahulu
- Ekspor bernama `tocHydrate(root, scroll_view = window, offset = 110)`: mengambil alih node `.Menu.Toc` yang dirender statis dan mengikat penyorotan guliran, mengembalikan fungsi pelepasan
