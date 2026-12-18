# Menu navigasi panel sisi kabur jenis siling

Panel navigasi atas-sisi kaca cecair lancar (tanpa bayang luar), melalui `var(--nav-top, 68px)` ia terpadu dengan lancar untuk mengecil/menunjuk bar navigasi atas, menetapkan kedudukan dan mengehadkan ketinggian kawasan paparan; ia dilengkapi dengan garisan pemisah tajuk, inden berbilang peringkat (`.L3`) dan bar penunjuk biru di sebelah kiri untuk status semasa, serta menyokong pemaparan dinamik CSR dan penghidratan progresif SSG.

## Contoh penggunaan

```js
import Menu, { menuHydrate } from './ui/Menu/_.js'

const { setItems, setActive, setTitle, unmount } = Menu(
  host,
  'Dokumen',
  [
    ['Permulaan Pantas', '#start', true],
    ['Struktur Direktori', '#tree', false, 3]
  ],
  (href, idx) => {}
)

// Pemaparan DOM statik dengan penghidratan progresif
const [syncActive, unHydrate] = menuHydrate(document.querySelector('.Menu'))
```

## Parameter dan eksport

- Eksport lalai `Menu(dom, title, item_li, onPick)`: item merujuk kepada `[label, href, active, level]`, dan mengembalikan `{ setItems, setActive, setTitle, unmount }`
- Eksport bernama `menuHydrate(root, onPick)`: mengambil alih nod `.Menu` yang telah dipaparkan terlebih dahulu secara terus, dan mengembalikan `[setActive, unmount]`
