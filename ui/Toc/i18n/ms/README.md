# Navigasi Rangka Kandungan Artikel

Komponen rangka kandungan terapung di sebelah kanan yang menggabungkan `Menu` dan `scrollSpy`, menyokong pengimbasan automatik tajuk ber-`id` daripada bekas artikel, penyorotan segerak tatalan, serta penghidratan langsung direktori statik SSG.

## Perkara Penting untuk Integrasi

Mount kandungan utama dahulu, kemudian hantar hasil `spyScan(article)` ke direktori. Selepas menukar artikel, panggil `init(title, src)`; komponen akan menggantikan pendengar tatalan yang lama. Apabila menggunakan bekas tatalan tersuai, hantar bekas yang sama ke direktori. Semasa nyahpasang, panggil `unmount()`.

## Contoh Penggunaan

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// Imbasan automatik render CSR
const [init, unmount] = Toc(aside)
init('Direktori', spyScan(article_el))

// Penghidratan statik SSG
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Parameter dan Eksport

- `Toc(dom, scroll_view = window, offset = 110)` mengembalikan `[init, unmount]`.
- `init(title, src)` mengemas kini tajuk dan direktori secara segerak. `src` ialah tatasusunan `[[id, label, level, el?], ...]`, selaras dengan output `spyScan`.
- Eksport bernama `tocHydrate(root, scroll_view = window, offset = 110)`: mengambil alih nod `.Menu.Toc` yang dirender secara statik dan mengikat penyorotan tatalan, mengembalikan fungsi nyahpasang
