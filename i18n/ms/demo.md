# Panduan Penulisan dan Penyahpepijatan Demo

Setiap komponen mempunyai pratonton bebas yang lengkap dengan sendirinya di bawah `ui/<Comp>/demo/`, tanpa rangkaian prasyarat bahagian belakang, bagi memudahkan penyahpepijatan bebas dan penerimaan automasi pelayar.

## 1. Garis Panduan Penulisan Demo (`ui/<Comp>/demo/`)

- Fail titik masuk `demo/_.js` mengeksport fungsi tulen `(dom) => unmount`, yang membersihkan komponen dan langganan peristiwa semasa penyahpasangan.
- Gaya susun atur demo ditulis dalam `demo/_.styl`; dilarang memindahkan jarak, latar belakang atau bingkai luar bagi tujuan paparan ke dalam `_.styl` komponen itu sendiri.
- Dilarang menulis `@import '../_.styl'` atau `@import` merentas komponen dalam `demo/_.styl`; komponen yang akan didemonstrasikan dan komponen kebergantungannya mesti diimport melalui `import` JS.
- Gunakan data simulasi untuk memaparkan keadaan teras dan interaksi tipikal, serta elakkan unsur yang berulang dan berlebihan:
  - Jangan tulis semula nama komponen, pengenalan panjang atau butang penukaran bahasa 「Bahasa Cina / Bahasa Inggeris」 dalam demo
  - Bar atas tapak paparan telah menyepadukan [I18n](../../ui/I18n/); semasa menyahpepijat komponen tunggal dengan `bun dev <Comp>`, [dev.js](../../pkg/cli/src/cmd/dev.js) akan memasang penukar bahasa global secara automatik di penjuru kanan atas
  - Komponen tetingkap timbul modal (seperti [Box](../../ui/Box/)) dicetuskan oleh klik butang; jangan biarkannya timbul secara automatik semasa pemasangan sehingga menutup seluruh halaman

## 2. Perintah Penyahpepijatan Setempat

- Mulakan pratonton tapak paparan seluruh pustaka:

```sh
bun dev
```

- Mulakan pratonton terasing komponen tunggal (menyokong HMR dan kemas kini panas entri):

```sh
bun dev Copy
```

- Akses `http://127.0.0.1:3000` secara seragam melalui pelayar (gunakan `127.0.0.1` dan bukannya `localhost`).
- Selepas menambah atau memadam direktori komponen di bawah `ui/`, mulakan semula `bun dev` supaya cache indeks direktori mengimbas semula semua komponen.

## 3. Senarai Semak Penerimaan Pelayar

- Pastikan konsol dan permintaan rangkaian bebas daripada ralat 4xx/5xx atau pengecualian skrip.
- Tiada limpahan bar tatal mendatar pada kedua-dua desktop (`1280x800`) dan peranti mudah alih (`390x844`).
- Tab, pilihan juntai bawah, pembukaan tetingkap timbul, penutupan dengan Esc/overlay, maklum balas salinan, penapisan carian dan navigasi papan kekunci semuanya boleh dicetuskan seperti biasa.
- Garis tepi senarai kad, kotak input, kotak kod dan butang ikon adalah sejajar, tanpa teks terhimpit yang menyebabkan pembalutan baris.
