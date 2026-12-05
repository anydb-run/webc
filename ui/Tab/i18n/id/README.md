# Komponen Pengalih Tab (mendukung panel opsional dan persistensi lokal)

Komponen bilah tab lintas platform, mendukung peralihan tab navigasi murni serta tampilan tab dengan panel konten.

## Contoh Penggunaan

```js
import Tab from './Tab/_.js'
import { $txt } from '@webc.site/web'

const [setVal, unmount] = Tab(
  container,
  [
    ['bun', 'bun', (panel) => $txt(panel, 'bun x @webc.site/cli add Copy')],
    ['npx', 'npx', (panel) => $txt(panel, 'npx @webc.site/cli add Copy')]
  ],
  'bun',
  (val) => console.log('tab:', val),
  'my_pm_tab'
)
```

## Parameter dan Nilai Kembalian

- `dom`: node host untuk mounting
- `item_li`: array konfigurasi tab `[[val, label, renderPanel?], ...]`, di mana `label` mendukung string atau fungsi
- `active_val`: nilai item yang dipilih secara default
- `onChange(val)`: callback saat item terpilih berubah
- `store_key`: nama kunci persistensi `localStorage` (opsional)
- Mengembalikan `[setVal, unmount]`: fungsi peralihan aktif dan fungsi pembersihan
