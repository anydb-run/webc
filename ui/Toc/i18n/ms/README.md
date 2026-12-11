# Navigasi Rangka Kandungan Artikel

Komponen rangka kandungan terapung di sebelah kanan yang menggabungkan `Menu` dan `scrollSpy`, menyokong pengimbasan automatik tajuk ber-`id` daripada bekas artikel, penyorotan segerak tatalan, serta penghidratan langsung direktori statik SSG.

## Contoh Penggunaan

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'

// Imbasan automatik render CSR
const [setSource, setTitle, unmount] = Toc(aside, 'Direktori', article_el)

// Penghidratan statik SSG
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Parameter dan Eksport

- Eksport lalai `Toc(dom, title, src, scroll_view = window, offset = 110)`: `src` menyokong elemen bekas atau `[[label, id, level], ...]`, mengembalikan `[setSource, setTitle, unmount]`
- Eksport bernama `tocHydrate(root, scroll_view = window, offset = 110)`: mengambil alih nod `.Menu.Toc` yang dirender secara statik dan mengikat penyorotan tatalan, mengembalikan fungsi nyahpasang
