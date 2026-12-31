# Panduan Penulisan dan Penalaan Demonstrasi

Setiap komponen mempunyai pratonton berasingan yang terkandung sendiri di bawah `ui/<Comp>/demo/`, mencapai sifar prasyarat backend dan penyesuaian pelbagai bahasa, memudahkan penalaan berasingan dan penerimaan automatikasi pelayar.

## 1. Piawai Penulisan Demonstrasi (`ui/<Comp>/demo/`)

- Fail masuk `demo/_.js` mengeksport fungsi tulen `(dom) => unmount`; pada pelepasan, gunakan `$unRoot(wrap, [...])` untuk membersihkan komponen, langganan `i18n` dan nod DOM.
- Teks demonstrasi ditulis di `demo/i18n/zh/_.nt` dan disegarkan di tempat asal melalui `$i18n` (pengkodan tetap rentang bahasa semula adalah dilarang, dan penggunaan semula merentasi sempadan `_.nt` badan komponen juga tidak dibenarkan apabila `demo/i18n/` tiada).
- Susun atur kontainer am lebih mengutamakan penggunaan semula [ui/_demo](../../../ui/_demo/_.js) (cth. `DemoRow`, `DemoCol`, `DemoMsg`); gaya khusus demonstrasi komponen ditulis di `demo/_.styl`, dan adalah dilarang menulis jarak, latar belakang atau sempadan untuk tujuan paparan secara songsang ke dalam `_.styl` komponen itu sendiri.
- Adalah dilarang menulis `@import '../_.styl'` atau `@import` merentasi komponen dalam `demo/_.styl`; komponen demonstrasi dan komponen bergantung didatangkan melalui `import` JS.
- Gunakan data simulasi untuk mempamerkan keadaan teras dan interaksi tipikal, elakkan elemen yang berlebihan:
  - Jangan menulis semula nama komponen, pengenalan panjang, atau butang togol bahasa "Chinese / English" dalam demo
  - Bar atas laman paparan telah mengintegrasikan [I18n](../../../ui/I18n/); semasa penalaan komponen tunggal `bun dev <Comp>`, [dev.js](../../../pkg/cli/src/cmd/dev.js) akan memasang pemilih bahasa global secara automatik di penjuru kanan atas
  - Komponen jenis modal pop-up (seperti [Box](../../../ui/Box/)) dicetuskan melalui klik butang; jangan secara automatik mempop-up semasa pemasangan yang menutupi seluruh halaman

## 2. Perintah Penalaan Tempatan

- Mula pratonton laman paparan seluruh fail (membina semula indeks dan penyegaran hab secara automatik apabila menambah atau mengubah suai komponen `ui/` dan entri):

```sh
bun dev
```

- Mula pratonton terasing komponen tunggal (menyokong HMR dan kemas kini hab entri):

```sh
bun dev Copy
```

- Pelayar secara seragam mengakses `http://127.0.0.1:3000` (menggunakan `127.0.0.1` bukannya `localhost`).

## 3. Senarai Semak Penerimaan Pelayar

- Semak konsol dan permintaan rangkaian tiada 4xx/5xx atau pengecualian skrip.
- Desktop (`1280x800`) dan mudah alih (`390x844`) kedua-duanya tiada tumpahan bar skrol mendatar.
- Apabila menukar bahasa berbeza (cth. Cina / Inggeris / Jepun / Arab RTL), tajuk demonstrasi, butang dan teks keadaan disegarkan secara selari di tempat asal.
- Tab, pilihan senarai turun, pop-up dibuka dan Esc/tutup topeng, maklum balas salin, penapisan carian dan navigasi papan kekunci semuanya boleh dicetuskan secara normal.
- Senarai kad, kotak input, kotak kod dan sempadan butang ikon disusun selari, tiada teks yang mampat atau balit baris.
