# Pelacakan Penyorotan Jangkar Gulir

Listener gulir JS murni dan ringan yang secara real-time menghitung indeks judul yang sedang dibaca dalam viewport atau kontainer gulir, menggerakkan penyorotan otomatis pada daftar isi di bilah samping; sekaligus menyediakan alat pemindaian judul otomatis `spyScan`.

## Contoh Penggunaan

```js
import scrollSpy, { spyScan } from './ui/scrollSpy/_.js'

const heading_li = spyScan(article_el),
  un = scrollSpy(
    heading_li.map(([, , , el]) => el),
    (idx) => setActive(idx)
  )
```

## Parameter dan Ekspor

- Ekspor default `scrollSpy(target_li, onActive, scroll_view = window, offset = 110)`: mendengarkan peristiwa gulir pada `scroll_view`, saat indeks elemen yang cocok berubah, memanggil callback `onActive(idx, el)`, mengembalikan fungsi pembersihan `unmount()`
- Ekspor bernama `spyScan(container, sel = 'h2[id], h3[id]')`: memindai elemen judul yang memiliki `id` di dalam kontainer, mengembalikan `[[id, text, level, el], ...]`
