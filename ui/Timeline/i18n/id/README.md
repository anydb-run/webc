# Navigasi Lini Masa Kartu Tanggal Grup Tahun

Navigasi lini masa tahun yang menempel di atas untuk daftar artikel blog dan log versi. Pada desktop, ditampilkan sebagai kartu kaca cair tanpa bayangan luar dan bingkai pilihan `3px double`. Pada perangkat seluler (`<= 860px`), otomatis menyusut menjadi rel geser horizontal yang menempel, dilengkapi laci arsip penuh `Side`. Mendukung rendering CSR dan hidratasi statis SSG.

## Contoh penggunaan

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'Blog',
  [['2026', [['Rilis Mesin', '12-06', '/blog/release', true, '2026-12-06']]]],
  document.body,
  (href) => {}
)

// DOM statis dengan hidratasi progresif
const unHydrate = timelineHydrate(document.getElementById('BlogSide'), document.body)
```

## Parameter dan Ekspor

- Ekspor default `Timeline(dom, title, group_li, pop_dom, onPick, extraRender)`: mengembalikan `{ setGroups, setActive, setTitle, unmount }`
- Ekspor bernama `timelineHydrate(root, pop_dom, onPick)`: menyorot kartu di tengah pada perangkat seluler dan memasang laci arsip pada tombol pemicu, mengembalikan fungsi pelepasan
