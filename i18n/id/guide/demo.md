# Panduan Penulisan dan Penyesuaian Demonstrasi

Setiap komponen memiliki pratinjau mandiri di bawah `ui/<Comp>/demo/`, tanpa tautan rantai depan backend dan mendukung adaptasi multibahasa, yang memudahkan penyesuaian mandiri serta penerimaan otomatisasi peramban.

## 1. Norma Penulisan Demonstrasi (`ui/<Comp>/demo/`)

- File entri `demo/_.js` mengekspor fungsi murni `(dom) => unmount`; saat melepas, gunakan `$unRoot(wrap, [...])` untuk membersihkan komponen, langganan `i18n`, dan node DOM.
- Teks demonstrasi ditulis di `demo/i18n/zh/_.nt` dan diperbarui di tempat melalui `$i18n` (string bahasa alami dilarang ditulis secara keras; penggunaan lintas batas `_.nt` milik komponen itu sendiri juga tidak diizinkan saat `demo/i18n/` tidak ada).
- Untuk tata letak wadah umum, prioritaskan penggunaan kembali [ui/_demo](../../../ui/_demo/_.js) (seperti `DemoRow`, `DemoCol`, `DemoMsg`); gaya khusus demonstrasi komponen ditulis di `demo/_.styl`. Jarak, latar belakang, atau bingkai yang bertujuan untuk tampilan dilarang ditulis balik ke `_.styl` komponen itu sendiri.
- Di `demo/_.styl` dilarang menulis `@import '../_.styl'` atau `@import` lintas komponen; komponen yang didemonstrasikan dan komponen dependensinya diimpor melalui `import` JS.
- Gunakan data simulasi untuk menampilkan status inti dan interaksi tipikal, serta hindari elemen berulang dan berlebihan:
  - Jangan menulis ulang nama komponen, paragraf pengenalan panjang, atau tombol beralih bahasa 「中文 / English」 di dalam demo
  - Bar navigasi atas situs demonstrasi telah mengintegrasikan [I18n](../../../ui/I18n/); saat penyesuaian satu komponen dengan `bun dev <Comp>`, [dev.js](../../../pkg/cli/src/cmd/dev.js) akan secara otomatis memasang pengalih bahasa global di pojok kanan atas
  - Komponen jenis pop-up modal (seperti [Box](../../../ui/Box/)) dipicu oleh klik tombol; jangan memunculkannya secara otomatis saat pemasangan sehingga menutupi seluruh halaman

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

- Pastikan konsol dan permintaan jaringan tidak menampilkan 4xx/5xx atau pengecualian skrip.
- Baik pada desktop (`1280x800`) maupun seluler (`390x844`), tidak boleh ada guliran horizontal yang melampaui batas.
- Saat beralih antar bahasa (seperti Mandarin / Inggris / Jepang / Arab RTL), judul demonstrasi, tombol, dan teks status harus diperbarui secara sinkron di tempat.
- Tab, pilihan tarik-turun, pembukaan pop-up, penutupan dengan Esc/masker, umpan balik penyalinan, pemfilteran pencarian, dan navigasi keyboard semuanya harus dapat dipicu dengan normal.
- Daftar kartu, kotak input, kotak kode, dan tombol ikon harus memiliki garis tepi yang sejajar, tanpa teks yang tertekan hingga berganti baris.
