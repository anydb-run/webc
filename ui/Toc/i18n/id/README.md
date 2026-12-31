# Navigasi kerangka isi artikel

Komponen kerangka isi yang melayang di sisi kanan, menggunakan kombinasi `Menu` dan `scrollSpy`, mendukung pemindaian otomatis judul ber-`id` dari kontainer artikel, penyorotan terhubung guliran, serta hidrasi langsung kerangka statis SSG.

## Poin-Poin Integrasi

Mount konten utama terlebih dahulu, lalu teruskan hasil `spyScan(article)` ke direktori. Setelah beralih artikel, panggil `init(title, src)`; komponen akan mengganti listener scroll yang lama. Saat menggunakan kontainer scroll kustom, teruskan kontainer yang sama ke direktori. Saat unmount, panggil `unmount()`.

## Contoh penggunaan

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// CSR: render pemindaian otomatis
const [init, unmount] = Toc(aside)
init('Daftar Isi', spyScan(article_el))

// SSG: hidrasi statis
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Parameter dan ekspor

- `Toc(dom, scroll_view = window, offset = 110)` mengembalikan `[init, unmount]`.
- `init(title, src)` memperbarui judul dan direktori secara sinkron. `src` berupa array `[[id, label, level, el?], ...]` yang sesuai dengan keluaran `spyScan`.
- Ekspor bernama `tocHydrate(root, scroll_view = window, offset = 110)`: mengambil alih node `.Menu.Toc` yang dirender statis dan mengikat penyorotan guliran, mengembalikan fungsi pelepasan
