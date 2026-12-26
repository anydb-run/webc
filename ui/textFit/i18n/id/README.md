# Penyesuaian Ukuran Font Teks Adaptif

Menggunakan pengukuran canvas offscreen dan pemecahan baris via pemrograman dinamis untuk menghitung otomatis ukuran font paling seimbang dan pas dengan lebar kontainer tanpa reflow DOM.

## Poin Integrasi

Ekspor default `textFit(el, min_size = 16, max_size = 26, prop = '', max_lines = 4)`. Mengembalikan `[sync, stop]`. Jika `prop` diberikan, tulis ke variabel CSS yang ditentukan (misalnya `'--hero-size'`); jika diabaikan, tulis langsung ke `fontSize`.

Komponen menghitung sekali secara langsung saat di-mount, dan menggunakan ulang `watchLayout` dari `dom/resize.js` untuk memantau `ResizeObserver`, `document.fonts.ready`, dan `loadingdone` secara bersamaan; setelah teks atau bahasa berganti, panggil `sync()` untuk memperbarui. Lewati pembaruan jika konten kosong atau lebar kontainer bernilai `0`. Memanggil `stop()` akan memutus pemantauan dan menghapus gaya inline atau variabel yang telah ditulis.

Entri algoritma murni `ui/textFit/fit.js` tidak bergantung pada DOM, dapat diimpor secara terpisah dan digunakan kembali di pengujian atau tahap build.

## Contoh Penggunaan

```js
const [sync, stop] = textFit(brief_el, 16, 26, '--hero-size')
// Pemicu manual setelah teks berubah
sync()
// Bersihkan saat unmount
stop()
```

## Parameter dan Nilai Kembalian

- `el`：Elemen teks yang memerlukan penyesuaian ukuran font adaptif
- `min_size = 16`：Ukuran font minimum (px)
- `max_size = 26`：Ukuran font maksimum (px)
- `prop = ''`：Nama variabel CSS target; jika kosong, tulis ke `el.style.fontSize`
- `max_lines = 4`：Jumlah baris maksimum yang diizinkan
- Mengembalikan `[sync, stop]`：fungsi hitung ulang manual dan fungsi pembersihan idempoten
