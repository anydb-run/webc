# Navigasi Lini Masa Kartu Tanggal Grup Tahun

Daftar kartu tanggal berkelompok per tahun untuk daftar artikel blog dan log versi; pada desktop tampil sebagai bilah sisi menempel, sedangkan pada layar sempit (`<= 860px`) mundur menjadi daftar biasa dengan lebar halaman, mendukung rendering CSR dan hydrasi statis SSG.

## Contoh penggunaan

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'Blog',
  [['2026', [['Rilis Mesin', '12-06', '/blog/release', true, '2026-12-06']]]],
  (href) => {}
)

// Hydrasi progresif DOM statis (memasang filter dropdown tag)
const unHydrate = timelineHydrate(document.getElementById('BlogSide'))
```

## Parameter dan Ekspor

- Ekspor default `Timeline(dom, title, group_li, onPick, extraRender)`: mengembalikan `{ setGroups, setActive, setTitle, unmount }`
- Ekspor bernama `timelineHydrate(root)`: menghidrasi dropdown `.TagFilter` yang dihasilkan langsung oleh SSR menjadi `ui/TagFilter`, menyembunyikan kartu yang tidak cocok berdasarkan `data-tag` kartu serta tahun kosong, dan mengembalikan fungsi pelepasan
