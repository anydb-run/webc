# Komponen perpindahan tab (mendukung sudut cekung mulus dan persistensi)

Komponen bilah tab lintas platform yang mendukung peralihan navigasi murni, render tab kustom, dan tampilan tab bersudut cekung mulus dengan panel berisi konten.

Hanya gunakan [TabLine](https://webc.site/zh/ui/TabLine) saat membutuhkan bilah tab dengan garis bawah pendek. Keduanya berbagi status terpilih dan operasi keyboard. Tombol panah kiri dan kanan untuk beralih secara berurutan, `Home` dan `End` untuk pindah ke awal atau akhir.

## Poin integrasi

Setiap item minimal menyediakan nilai dan label. Jika perlu menyesuaikan konten, teruskan `renderPanel(panel)` dan `labelRender(button)`. `setVal(value)` secara default memicu `onChange(value)` saat nilai berubah; gunakan `setVal(value, false)` jika hanya ingin menyinkronkan antarmuka. Panggil `unmount()` saat pelepasan.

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
- Parameter keenam `lazy` secara default bernilai `false`. Jika diset ke `true`, `renderPanel` hanya dieksekusi saat panel pertama kali dipilih. Saat beralih ke panel lain lalu kembali, konten yang telah dimasukkan tetap dipertahankan. Jika diperlukan pemuatan asinkron, callback panel dapat langsung mengembalikan fungsi pembersihan dari [lazyMount](../lazyMount/).
- Mengembalikan `[setVal, setLabels, unmount]`: fungsi untuk beralih secara aktif, fungsi `setLabels([label, ...])` untuk memperbarui teks tab berdasarkan posisi, serta fungsi pembersihan
