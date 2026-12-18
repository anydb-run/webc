# Navigasi garis masa kad tarikh kumpulan tahun

Senarai kad tarikh yang dikumpulkan mengikut tahun untuk senarai artikel blog dan log versi; pada desktop, ia menjadi bar sisi melekat, manakala pada skrin sempit (`<= 860px`), ia kembali menjadi senarai biasa selebar halaman. Menyokong pemaparan CSR dan penghidratan statik SSG.

## Contoh penggunaan

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'Blog',
  [['2026', [['Pelancaran enjin', '12-06', '/blog/release', true, '2026-12-06']]]],
  (href) => {}
)

// Penghidratan progresif DOM statik (memasang penapis lungsur turun tag)
const unHydrate = timelineHydrate(document.getElementById('BlogSide'))
```

## Parameter dan eksport

- Eksport lalai `Timeline(dom, title, group_li, onPick, extraRender)`: mengembalikan `{ setGroups, setActive, setTitle, unmount }`
- Eksport bernama `timelineHydrate(root)`: menghidratkan lungsur turun `.TagFilter` yang dipaparkan terus oleh SSR kepada `ui/TagFilter`, menyembunyikan kad yang tidak sepadan dan tahun kosong berdasarkan `data-tag` kad, serta mengembalikan fungsi nyahpasang
