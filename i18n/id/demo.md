# Panduan Penulisan dan Penyesuaian Demonstrasi

Setiap komponen memiliki pratinjau mandiri yang terbungkus di bawah `ui/<Comp>/demo/`, tanpa tautan rantai depan backend dan dengan adaptasi multibahasa, sehingga memudahkan penyesuaian mandiri serta penerimaan otomatisasi peramban.

## 1. Norma Penulisan Demonstrasi (`ui/<Comp>/demo/`)

- File entri `demo/_.js` mengekspor fungsi murni `(dom) => unmount`; saat melepas, gunakan `$un([...], () => $rm(dom, wrap))` untuk membersihkan komponen, langganan `i18n`, dan nodus DOM.
- Teks demonstrasi ditulis di `demo/i18n/zh/_.nt` dan diperbarui di tempat melalui `$i18n` (string bahasa alami secara langsung dilarang; tidak boleh menggunakan `_.nt` milik komponen itu sendiri untuk penggunaan lintas batas ketika `demo/i18n/` tidak ada).
- Untuk tata letak wadah umum, utamakan penggunaan kembali [ui/_demo](../../ui/_demo/_.js) (seperti `DemoRow`, `DemoCol`, `DemoMsg`); gaya khusus untuk demonstrasi komponen ditulis di `demo/_.styl`. Jarak, latar belakang, atau bingkai yang bertujuan untuk tampilan dilarang ditulis balik ke `_.styl` milik komponen itu sendiri.
- Melarang menulis `@import '../_.styl'` atau `@import` lintas komponen di `demo/_.styl`; komponen yang didemonstrasikan dan komponen dependensinya harus diimpor melalui `import` JS.
- Gunakan data simulasi untuk menampilkan status inti dan interaksi tipikal, hindari elemen yang berulang dan berlebihan:
  - Jangan menulis ulang nama komponen, uraian panjang, atau tombol pengalih bahasa "Tionghoa / Inggris" di dalam demo
  - Bar navigasi atas situs demonstrasi telah mengintegrasikan [I18n](../../ui/I18n/); saat menyesuaikan satu komponen dengan `bun dev <Comp>`, [dev.js](../../pkg/cli/src/cmd/dev.js) akan secara otomatis memasang pengalih bahasa global di pojok kanan atas
  - Komponen jenis pop-up modal (seperti [Box](../../ui/Box/)) dipicu oleh klik tombol, jangan memunculkannya secara otomatis saat pemasangan hingga menutupi seluruh halaman

## 2. Perintah Penyesuaian Lokal

- Mulai pratinjau situs demonstrasi seluruh pustaka (indeks akan dibangun ulang dan pembaruan panas dilakukan secara otomatis saat komponen atau entri di `ui/` ditambahkan atau diubah):

```sh
bun dev
```

- Mulai pratinjau terisolasi untuk satu komponen (mendukung HMR dan pembaruan panas entri):

```sh
bun dev Copy
```

- Akses secara seragam melalui peramban ke `http://127.0.0.1:3000` (gunakan `127.0.0.1`, bukan `localhost`).

## 3. Daftar Periksa Penerimaan Peramban

- Pastikan tidak ada respons 4xx/5xx atau pengecualian skrip di konsol dan permintaan jaringan.
- Tidak ada gulir horizontal yang melampaui batas, baik pada desktop (`1280x800`) maupun seluler (`390x844`).
- Saat beralih antar bahasa (seperti Zh / En / Ja / Ar RTL), judul demonstrasi, tombol, dan teks status harus diperbarui secara sinkron di tempat.
- Tab, pilihan tarik-turun, pembukaan pop-up, penutupan dengan Esc/masker, umpan balik penyalinan, pemfilteran pencarian, dan navigasi keyboard semuanya harus dapat dipicu dengan normal.
- Garis tepi daftar kartu, kotak input, kotak kode, dan tombol ikon harus sejajar, tanpa teks yang tertekan hingga berganti baris.
