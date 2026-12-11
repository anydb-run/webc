# Navigasi kerangka isi artikel

Komponen kerangka isi yang melayang di sisi kanan, menggunakan kombinasi `Menu` dan `scrollSpy`, mendukung pemindaian otomatis judul ber-`id` dari kontainer artikel, penyorotan terhubung guliran, serta hidrasi langsung kerangka statis SSG.

## Contoh penggunaan

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'

// CSR: render pemindaian otomatis
const [setSource, setTitle, unmount] = Toc(aside, 'Kerangka Isi', article_el)

// SSG: hidrasi statis
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Parameter dan ekspor

- Ekspor default `Toc(dom, title, src, scroll_view = window, offset = 110)`: `src` mendukung elemen kontainer atau `[[label, id, level], ...]`, mengembalikan `[setSource, setTitle, unmount]`
- Ekspor bernama `tocHydrate(root, scroll_view = window, offset = 110)`: mengambil alih node `.Menu.Toc` yang dirender statis dan mengikat penyorotan guliran, mengembalikan fungsi pelepasan
