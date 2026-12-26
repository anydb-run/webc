# Penyesuaian Saiz Fon Teks Automatik

Menggunakan pengukur kanvas luar skrin dan pengaturcaraan dinamik untuk pemecahan baris, secara automatik mengira saiz fon paling seimbang dan muat dengan lebar bekas, tanpa mencetuskan reflow DOM.

## Panduan Integrasi

Eksport lalai `textFit(el, min_size = 16, max_size = 26, prop = '', max_lines = 4)`. Mengembalikan `[sync, stop]`. Apabila `prop` diberikan, nilai ditulis ke pemboleh ubah CSS yang dinyatakan (misalnya `'--hero-size'`); jika dikecualikan, nilai ditulis terus ke `fontSize`.

Komponen dikira sekali serta-merta semasa pemasangan (mount), dan memakai semula `watchLayout` daripada `dom/resize.js` untuk memantau `ResizeObserver`, `document.fonts.ready` serta `loadingdone` secara serentak; setelah teks atau bahasa ditukar, panggil `sync()` untuk menyegarkan. Kemaskini dilangkau apabila kandungan kosong atau lebar kontena ialah `0`. Memanggil `stop()` akan memutuskan pemantauan serta membersihkan gaya dalam-baris atau pemboleh ubah yang telah ditulis.

Pemasukan algoritma tulen `ui/textFit/fit.js` tidak bergantung pada DOM, boleh diimport secara berasingan untuk digunakan semula dalam ujian atau ketika binaan.

## Contoh Penggunaan

```js
const [sync, stop] = textFit(brief_el, 16, 26, '--hero-size')
// Tercetus secara manual selepas kandungan teks berubah
sync()
// Bersihkan semasa unmount
stop()
```

## Parameter dan Nilai Pulang

- `el`：Elemen teks yang memerlukan penyesuaian saiz fon
- `min_size = 16`：Saiz fon minimum (px)
- `max_size = 26`：Saiz fon maksimum (px)
- `prop = ''`：Nama pemboleh ubah CSS sasaran; jika kosong, ditulis ke `el.style.fontSize`
- `max_lines = 4`：Bilangan baris maksimum yang dibenarkan
- Mengembalikan `[sync, stop]`：Fungsi pengiraan semula manual dan fungsi pembersihan idempoten
