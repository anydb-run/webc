# Menu navigasi sampingan buram model menempel di atas

Panel navigasi atas-samping dengan kaca cair mulus (tanpa bayangan luar), yang posisinya terhubung secara mulus dan membatasi tinggi area tampilan saat panel navigasi atas dilipat/ditampilkan melalui `var(--nav-top, 68px)`. Panel ini dilengkapi garis pemisah judul, indentasi multi-level (`.L3`), serta indikator biru di sisi kiri untuk status aktif. Panel ini mendukung CSR (pengerendaman dinamis) dan SSG (hidrasi progresif).

## Contoh penggunaan

```js
import Menu, { menuHydrate } from './ui/Menu/_.js'

const { setItems, setActive, setTitle, unmount } = Menu(
  host,
  'Dokumentasi',
  [
    ['Panduan cepat', '#start', true],
    ['Struktur direktori', '#tree', false, 3]
  ],
  (href, idx) => {}
)

// Perenderan DOM statis dengan hidratasi progresif
const [syncActive, unHydrate] = menuHydrate(document.querySelector('.Menu'))
```

## Parameter dan ekspor

- Ekspor default `Menu(dom, title, item_li, onPick)`: item berupa `[label, href, active, level]`, mengembalikan `{ setItems, setActive, setTitle, unmount }`
- Ekspor bernama `menuHydrate(root, onPick)`: langsung mengambil alih node `.Menu` yang telah dipra-render, mengembalikan `[setActive, unmount]`
