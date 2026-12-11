# Komponen perpindahan tab (mendukung sudut cekung mulus dan persistensi)

Komponen bilah tab lintas platform, mendukung pengalihan navigasi murni, tab dinamis berbasis fungsi, serta tampilan tab sudut cekung mulus dengan panel konten.

## Contoh Penggunaan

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

## Parameter dan Nilai Kembalian

- `dom`: node host untuk mounting
- `item_li`: array konfigurasi tab `[[val, label, renderPanel?], ...]`, di mana `label` mendukung string atau fungsi
- `active_val`: nilai item yang dipilih secara default
- `onChange(val)`: callback saat item terpilih berubah
- `store_key`: nama kunci persistensi `localStorage` (opsional)
- Mengembalikan `[setVal, setLabels, unmount]`: fungsi untuk beralih secara aktif, fungsi untuk memperbarui teks label di tempat, dan fungsi pembersihan
