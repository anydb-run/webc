# Komponen penukaran tab (menyokong sudut konkaf lancar dan kekekalan data)

Komponen bar tab rentas platform yang menyokong penukaran navigasi tulen, tab dinamik berasaskan fungsi, dan paparan tab sudut konkaf lancar dengan panel kandungan.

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
- `item_li`: Tatasusunan konfigurasi label `[[val, label, renderPanel?], ...]`, di mana `label` menyokong rentetan atau fungsi
- `active_val`: Nilai item yang dipilih secara lalai
- `onChange(val)`：callback perubahan item terpilih
- `store_key`：Nama kunci pendabaran `localStorage` (pilihan)
- Mengembalikan `[setVal, setLabels, unmount]`：fungsi togol aktif, fungsi kemas kini teks label pada tempat, dan fungsi pembersihan
