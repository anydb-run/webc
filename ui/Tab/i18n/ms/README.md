# Komponen tukar tab (menyokong panel pilihan dan pemeliharaan tempatan)

Komponen bar tab rentas platform, menyokong penukaran tab navigasi tulen serta paparan tab dengan panel kandungan.

## Contoh penggunaan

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

## Parameter dan nilai pulangan

- `dom`: nod hos untuk pemasangan
- `item_li`: Tatasusunan konfigurasi label `[[val, label, renderPanel?], ...]`, di mana `label` menyokong rentetan atau fungsi
- `active_val`: Nilai item yang dipilih secara lalai
- `onChange(val)`：callback perubahan item terpilih
- `store_key`：Nama kunci pendabaran `localStorage` (pilihan)
- Mengembalikan `[setVal, unmount]`：fungsi pertukaran aktif dan fungsi pembersihan
