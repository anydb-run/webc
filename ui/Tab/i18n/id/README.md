# Komponen perpindahan tab (mendukung sudut cekung mulus dan persistensi)

Komponen bilah tab lintas platform yang mendukung peralihan navigasi murni, render tab kustom, dan tampilan tab bersudut cekung mulus dengan panel berisi konten.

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
- `item_li`: Array konfigurasi tab `[[val, label, renderPanel?, labelRender?], ...]`, `label` wajib berupa string, `labelRender(btn)` digunakan untuk memasang konten kustom di dalam tombol
- `active_val`: nilai item yang dipilih secara default
- `onChange(val)`: callback saat item terpilih berubah
- `store_key`: nama kunci persistensi `localStorage` (opsional)
- Mengembalikan `[setVal, setLabels, unmount]`: fungsi untuk beralih secara aktif, fungsi `setLabels([label, ...])` untuk memperbarui teks tab berdasarkan posisi, serta fungsi pembersihan
