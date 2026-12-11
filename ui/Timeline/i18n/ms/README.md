# Navigasi garis masa kad tarikh kumpulan tahun

Navigasi garis masa tahun melekat untuk senarai artikel blog dan log versi, dipaparkan pada desktop sebagai kad kaca cecair tanpa bayang luar dengan bingkai pilihan `3px double`, manakala pada peranti mudah alih (`<= 860px`) ia secara automatik diringkaskan menjadi landasan gelongsor melekap melintang dan dilengkapi laci arkib penuh `Side`. Menyokong pemaparan CSR dan penghidratan statik SSG.

## Contoh penggunaan

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'Blog',
  [['2026', [['Pelancaran enjin', '12-06', '/blog/release', true, '2026-12-06']]]],
  document.body,
  (href) => {}
)

// Penghidratan progresif DOM statik
const unHydrate = timelineHydrate(document.getElementById('BlogSide'), document.body)
```

## Parameter dan eksport

- Eksport lalai `Timeline(dom, title, group_li, pop_dom, onPick, extraRender)`: mengembalikan `{ setGroups, setActive, setTitle, unmount }`
- Eksport bernama `timelineHydrate(root, pop_dom, onPick)`: menonjolkan kad di tengah pada peranti mudah alih dan memasang laci arkib pada butang pencetus, mengembalikan fungsi nyahpasang
