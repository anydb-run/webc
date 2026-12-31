# Komponen penukaran tab (menyokong sudut konkaf lancar dan kekekalan data)

Komponen bar tab rentas platform yang menyokong pertukaran navigasi tulen, paparan tab tersuai, dan paparan tab bersudut lekuk yang lancar dengan panel ber kandungan.

Gunakan [TabLine](https://webc.site/zh/ui/TabLine) apabila hanya memerlukan bar tab dengan garisan bawah pendek. Kedua-duanya berkongsi status dipilih dan operasi papan kekunci. Kekunci anak panah kiri dan kanan menukar secara kitaran, manakala `Home` dan `End` memindah ke item pertama dan terakhir.

## Perkara penting untuk integrasi

Setiap item perlu menyediakan sekurang-kurangnya nilai dan label. Jika kandungan tersuai diperlukan, hantar `renderPanel(panel)` dan `labelRender(button)`. `setVal(value)` secara lalai mencetuskan `onChange(value)` apabila nilai berubah; untuk menyegerakkan antara muka sahaja, gunakan `setVal(value, false)`. Apabila dinyahpasang, panggil `unmount()`.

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
- Parameter keenam `lazy` secara lalai ialah `false`. Apabila `true` dihantar, `renderPanel` hanya dilaksanakan semasa panel pertama kali dipilih; apabila beralih keluar dan kembali semula, kandungan yang telah dimasukkan akan dikekalkan. Jika pemuatan asinkron diperlukan, fungsi balik panel boleh terus mengembalikan fungsi pembersihan daripada [lazyMount](../lazyMount/).
- Mengembalikan `[setVal, setLabels, unmount]`: fungsi penukaran aktif, fungsi `setLabels([label, ...])` untuk mengemas kini teks tab mengikut kedudukan, dan fungsi pembersihan
