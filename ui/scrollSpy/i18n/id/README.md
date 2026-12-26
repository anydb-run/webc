# Pelacakan Penyorotan Jangkar Gulir

Listener gulir JS murni dan ringan yang secara real-time menghitung indeks judul yang sedang dibaca dalam viewport atau kontainer gulir, menggerakkan penyorotan otomatis pada daftar isi di bilah samping; sekaligus menyediakan alat pemindaian judul otomatis `spyScan`.

## Poin-poin integrasi

Teruskan node judul yang diurutkan sesuai urutan baca dan `onActive(index, el)`. Saat pengikatan, item saat ini langsung disinkronkan; setelah itu, callback hanya dipanggil ketika item yang cocok berubah. Setelah konten utama dibangun ulang, lepaskan listener lama terlebih dahulu, lalu ikat ulang dengan daftar judul yang baru.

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

- Secara default mengekspor `scrollSpy(target_li, onActive, scroll_view = window, offset = 110)`: `target_li` ditetapkan sebagai array elemen, memantau peristiwa gulingan `scroll_view`, dan saat indeks elemen yang cocok berubah, memanggil kembali `onActive(idx, el)`. Fungsi ini mengembalikan fungsi pembersihan `unmount()`.
- Ekspor bernama `spyScan(container, sel = 'h2[id], h3[id]')`: memindai elemen judul yang memiliki `id` di dalam kontainer, mengembalikan `[[id, text, level, el], ...]`
