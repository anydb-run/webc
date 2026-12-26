# Penjejakan Penyorotan Penanda Tatalan

Pemantau tatalan JS ringkas dan tulen yang mengira indeks tajuk yang sedang dibaca dalam tetingkap paparan atau bekas tatalan secara masa nyata, untuk mengaktifkan penyorotan automatik pada direktori bar sisi; turut menyediakan alat imbasan tajuk automatik `spyScan`.

## Titik utama sambungan

Salurkan nod tajuk yang disusun mengikut urutan bacaan dan `onActive(index, el)`. Semasa pembindaan, item semasa disegerakkan serta-merta; selepas itu, fungsi panggilan balik hanya dicetuskan apabila item yang dipadankan berubah. Selepas kandungan utama dibina semula, tanggalkan pendengar lama dahulu, kemudian lakukan pembindaan semula menggunakan senarai tajuk yang baharu.

## Contoh Penggunaan

```js
import scrollSpy, { spyScan } from './ui/scrollSpy/_.js'

const heading_li = spyScan(article_el),
  un = scrollSpy(
    heading_li.map(([, , , el]) => el),
    (idx) => setActive(idx)
  )
```

## Parameter dan Eksport

- Eksport lalai `scrollSpy(target_li, onActive, scroll_view = window, offset = 110)`: `target_li` tetap sebagai array elemen, memantau peristiwa skrol pada `scroll_view`, apabila indeks elemen yang dicapai berubah, panggil balik `onActive(idx, el)`, kembalikan fungsi pembersih `unmount()`
- Eksport bernama `spyScan(container, sel = 'h2[id], h3[id]')`: mengimbas elemen tajuk yang mempunyai `id` dalam bekas, dan mengembalikan `[[id, text, level, el], ...]`
