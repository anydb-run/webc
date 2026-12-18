# Komponen penukaran tab (menyokong sudut konkaf lancar dan kekekalan data)

Komponen bar tab rentas platform yang menyokong pertukaran navigasi tulen, paparan tab tersuai, dan paparan tab bersudut lekuk yang lancar dengan panel ber kandungan.

## Contoh penggunaan

```js
const [setVal, setLabels, unmount] = Tab(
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
- `item_li`: Tatasusunan konfigurasi tab `[[val, label, renderPanel?, labelRender?], ...]`, `label` ditetapkan sebagai rentetan, `labelRender(btn)` digunakan untuk memasang kandungan tersuai di dalam butang
- `active_val`: Nilai item yang dipilih secara lalai
- `onChange(val)`：callback perubahan item terpilih
- `store_key`：Nama kunci pendabaran `localStorage` (pilihan)
- Mengembalikan `[setVal, setLabels, unmount]`: fungsi penukaran aktif, fungsi `setLabels([label, ...])` untuk mengemas kini teks tab mengikut kedudukan, dan fungsi pembersihan
