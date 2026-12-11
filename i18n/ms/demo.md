# Panduan Penulisan dan Nyahpepijatan Demonstrasi

Setiap komponen mempunyai pratonton kendiri yang lengkap di bawah `ui/<Comp>/demo/`, tanpa memerlukan pautan hadapan bahagian belakang atau penyesuaian berbilang bahasa, bagi memudahkan nyahpepijatan bebas dan penerimaan automatik melalui pelayar.

## 1. Garis panduan penulisan demonstrasi (`ui/<Comp>/demo/`)

- Fail pintu masuk `demo/_.js` mengeksport fungsi tulen `(dom) => unmount`. Semasa nyahpasang, gunakan `$un([...], () => $rm(dom, wrap))` untuk membersihkan komponen, langganan `i18n` dan nod DOM.
- Teks demonstrasi ditulis dalam `demo/i18n/zh/_.nt` dan disegarkan di tempat melalui `$i18n` (rentetan bahasa semula jadi yang dikodkan secara keras adalah dilarang; penggunaan semula fail `_.nt` daripada badan komponen secara merentas sempadan juga tidak dibenarkan jika tiada `demo/i18n/`).
- Untuk susun atur bekas umum, utamakan penggunaan semula [ui/_demo](../../ui/_demo/_.js) (seperti `DemoRow`, `DemoCol`, `DemoMsg`). Gaya khusus demonstrasi komponen ditulis dalam `demo/_.styl`. Jarak, latar belakang atau bingkai yang bertujuan paparan dilarang ditulis semula ke dalam `_.styl` komponen itu sendiri.
- Dilarang menulis `@import '../_.styl'` atau `@import` merentasi komponen dalam `demo/_.styl`. Komponen yang didemonstrasikan dan komponen kebergantungannya perlu diimport melalui `import` JS.
- Gunakan data simulasi untuk memaparkan keadaan teras dan interaksi lazim, serta elakkan unsur yang berulang dan berlebihan:
  - Jangan tulis semula nama komponen, perenggan pengenalan yang panjang atau butang penukaran bahasa "Cina / Inggeris" dalam demo.
  - Bar atas tapak pameran telah mengintegrasikan [I18n](../../ui/I18n/); semasa nyahpepijat komponen tunggal dengan `bun dev <Comp>`, [dev.js](../../pkg/cli/src/cmd/dev.js) akan memasang penukar bahasa global secara automatik di penjuru kanan atas.
  - Komponen tetingkap timbul modal (seperti [Box](../../ui/Box/)) dicetuskan oleh klik butang; jangan biarkannya muncul secara automatik semasa pemasangan sehingga menghalang seluruh halaman.

## 2. Perintah nyahpepijatan setempat

- Mulakan pratonton tapak pameran seluruh pustaka (indeks dibina semula dan segaran panas dilakukan secara automatik apabila komponen atau entri dalam `ui/` ditambah atau diubah):

```sh
bun dev
```

- Mulakan pratonton terpencil untuk satu komponen (menyokong HMR dan segaran panas entri):

```sh
bun dev Copy
```

- Akses semua pelayar melalui `http://127.0.0.1:3000` (gunakan `127.0.0.1` dan bukannya `localhost`).

## 3. Senarai semak penerimaan pelayar

- Pastikan tiada ralat 4xx/5xx atau pengecualian skrip dalam konsol dan permintaan rangkaian.
- Tiada tatalan mendatar atau limpahan pada paparan desktop (`1280x800`) dan mudah alih (`390x844`).
- Apabila menukar bahasa (seperti Cina / Inggeris / Jepun / Arab RTL), tajuk demonstrasi, butang dan teks keadaan disegarkan secara serentak di tempat.
- Tab, pilihan juntai bawah, pembukaan tetingkap timbul, penutupan dengan Esc/mask, maklum balas salinan, penapisan carian dan navigasi papan kekunci semuanya boleh dicetuskan seperti biasa.
- Senarai kad, kotak input, kotak kod dan butang ikon perlu sejajar di tepi, tanpa teks yang terhimpit atau terputus baris.
