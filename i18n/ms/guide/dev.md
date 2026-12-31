# Aliran pembangunan komponen

Seni bina empat lapisan komponen boleh guna semula dan kitaran pembangunan tertutup.

## 1. Pengasingan lapisan dan penggunaan semula kod awam

- Lapisan primitif platform [pkg/](../../../pkg/): menyimpan primitif pengkompilan, masa jalan dan alat binaan; tidak menulis tema visual atau logik perniagaan
- Lapisan alat JS tulen (`ui/<name>/`, penamaan camelCase, seperti [dom](../../../ui/dom/), [key](../../../ui/key/), [lazyMount](../../../ui/lazyMount/), [link](../../../ui/link/), [outTap](../../../ui/outTap/), [router](../../../ui/router/), [rx](../../../ui/rx/), [scrollHide](../../../ui/scrollHide/), [scrollSpy](../../../ui/scrollSpy/), [store](../../../ui/store/)): menyimpan tingkah laku dan logik alat JS tulen yang boleh digunakan semula merentasi komponen; tidak mengandungi `_.styl` atau `demo/`, boleh berfungsi sebagai modul kelas pertama dalam `webc add` dan import fail tunggal CDN, serta diklasifikasikan mengikut kegunaan dalam kategori seperti「Skrip tulen」atau「Permintaan dan penghalaan」di tapak pameran
- Lapisan komponen gaya asas (kelas `style`, penamaan PascalCase): seperti [Lg](../../../ui/Lg/) (token reka bentuk dan bahan kaca), [Bg](../../../ui/Bg/) (latar belakang kanvas tanpa sambungan), [Btn](../../../ui/Btn/) (sistem butang seragam), [Badge](../../../ui/Badge/), [DocGrid](../../../ui/DocGrid/), [Load](../../../ui/Load/); `_.js` tidak mengeksport sebarang JS, hanya melakukan pengimportan kesan sampingan `_.styl` sendiri dan komponen gaya asas
- Lapisan komponen interaksi dan kandungan (kelas `ui`, penamaan PascalCase): menggunakan semula komponen gaya asas dan modul alat JS tulen, mengeksport antara muka pemasangan fungsi tulen dan mengembalikan pemegang nyahpasang atau set kawalan (apabila terdapat berbilang pemegang dalam terupel, `unmount` diletakkan di akhir; jika 4 item atau lebih, objek bernama dikembalikan)
- Lapisan pemasangan tapak pameran [site/](../../../site/): mengekalkan konfigurasi halaman [site.nt](../../../site/site.nt), rangka Pug dan skrip permulaan; semua interaksi umum, primitif dan susun atur diturunkan sepenuhnya ke `ui/` atau `pkg/`
- Susun atur demonstrasi kongsi [ui/_demo/](../../../ui/_demo/): direktori berawalan `_` digunakan untuk mengongsi fungsi penjanaan data contoh dan gaya susun atur awam kepada `demo/` komponen (seperti `.DemoRow`, `.DemoCol`, `.DemoMsg`); proses kompilasi dan pengedaran secara automatik mengabaikan direktori berawalan garis bawah

## 2. Perancah dan perancangan direktori

- Sebelum mencipta yang baharu, semak komponen sedia ada di [ui/](../../../ui/) dan [Rujukan pantas komponen](../../../skill/ls.md); keupayaan asas yang boleh digunakan semula hendaklah diutamakan untuk penggunaan semula atau peluasan.
- Perancah mengemas kini [kumpulan komponen](../../../site/compGroup.js) secara automatik. Alat camelCase dimasukkan ke `cat_js`, komponen PascalCase ke `cat_ui`; boleh juga menggunakan `--cat` untuk menentukan kumpulan sedia ada. Jalankan `bun new motionCurve` di direktori akar repositori untuk mencipta komponen skrip tulen camelCase. Perancah hanya menjana `_.js` dan `i18n/zh/README.md`. Gantikan fungsi contoh, kemudian sahkan import bebas dan panggilan sebenar secara berasingan. Rujuk [ease](../../../ui/ease/) dan [textSegment](../../../ui/textSegment/).
- Komponen yang mempunyai gaya dan demonstrasi menggunakan penamaan PascalCase; jalankan arahan berikut untuk menjana direktori yang lengkap.

```sh
bun new Alert
```

- Konvensyen struktur direktori:
  - `ui/<Comp>/_.js`: titik masuk utama komponen
  - `ui/<Comp>/_.styl`: gaya komponen
  - `ui/<Comp>/demo/`: titik masuk pratonton bebas dan entri demonstrasi `demo/i18n/zh/_.nt` (`dl`/`pub` dan `add` diabaikan secara automatik)
  - `ui/<Comp>/i18n/zh/_.nt`: entri bahasa Cina komponen (hanya mengandungi teks yang digunakan oleh komponen itu sendiri)
  - `ui/<Comp>/i18n/zh/README.md`: dokumen penjelasan bahasa Cina komponen
  - `ui/<Comp>/svg/`: ikon SVG yang digunakan oleh komponen (dicipta mengikut keperluan)

## 3. Menulis logik komponen (`ui/<Comp>/_.js`)

- Sebelum memulakan pembangunan, baca [Garis panduan kod JS](../../../skill/js.md) (fungsi tulen tanpa `class`, fungsi anak panah, gabungkan pengisytiharan `const`, pemboleh ubah senarai diakhiri dengan `_li`, dan komen dalam bahasa Inggeris).
- Import semua primitif untuk nod, pertanyaan dan pembersihan secara seragam daripada [dom](../../../ui/dom/) (`../dom/_.js`):
  - Kontena dan tag: `$div`, `$b`, `$btn`, `$span`, `$a`, `$img`, `$scroll`, `$new`
  - Operasi dan pertanyaan: `$txt`, `$cls`, `$join`, `$toggle`, `$attr`, `$get`, `$has`, `$find`, `$style`, `$add`, `$ins`, `$rm`, `$clear`
  - Peristiwa dan nyahpasang: `$on`, `$esc`, `$root`, `$un` (mengagregasi beberapa fungsi nyahpasang dan memastikan pembersihan idempoten), `$unPush` (hanya mengumpul pemegang nyahpasang pilihan jenis fungsi)
- Larang memanggil `document.createElement` secara langsung; ketika membersihkan atau menggantikan subnod senarai dinamik, gunakan `$rm` atau `$clear`, jangan bergantung pada `.textContent = ''`, untuk memastikan kelakuan yang konsisten antara pelayar dan persekitaran ujian tanpa kepala.
- Komponen dilarang membuat permintaan perniagaan secara langsung. Antara muka yang diperlukan dihantar mengikut kedudukan kepada `init(load, submit)`; untuk fungsi pilihan yang sama, semua pemanggilan balik dihantar sekali gus mengikut kedudukan kepada `setXxx(a, b, c)` bagi pendaftaran dan penamatan seluruh kumpulan. Demonstrasi menyediakan data tempatan, manakala tapak sebenar menyuntik pemanggilan balik permintaan sendiri. Lihat [Panduan pembangunan komponen](../../../skill/webc.md) untuk contoh lengkap.
- Komponen yang menerima senarai atau label luaran mestilah menyokong pemuat `(lang) => ...` atau menyediakan pemegang kemaskini tempat seperti `init(title, item_li)`; keadaan bebas dikemas kini melalui `setActive`, memastikan pertukaran bahasa disegerakan tanpa muat semula dan keadaan interaktif pengguna dikekalkan (lihat [Spesifikasi Pelbagai Bahasa & Dokumentasi](./i18n.md)).
- Ketergantungan antara komponen diimport terus melalui laluan relatif (contohnya `import '../Btn/_.js'` atau `import scrollHide from '../scrollHide/_.js'`); [dl.js](../../../pkg/cli/src/cmd/dl.js) dan `webc add` akan menganalisis ketergantungan transitif secara automatik.

## 4. Penulisan Gaya dan Ikon (`ui/<Comp>/_.styl`)

- Ikuti [Spesifikasi Gaya & Reka Bentuk Tanpa Naik](./styl.md); utamakan semula token pemboleh ubah `Lg` dan nama kelas `Btn`/`Badge`; larang `@import` antara komponen.

## 5. Penulisan Demonstrasi & Dokumentasi Bebas

- Spesifikasi demonstrasi lihat [Panduan Demonstrasi & Penyahpepijatan](./demo.md); spesifikasi entri dan README lihat [Spesifikasi Pelbagai Bahasa & Dokumentasi](./i18n.md).

## 6. Ujian & Penerimaan Visual

1. Tambah ujian unit komponen baharu dalam [ui.component.test.js](../../../test/ui.component.test.js); apabila melibatkan penambahan atau pemadaman direktori `ui/` serta perubahan ketergantungan antara komponen, kemas kini [site.test.js](../../../test/site.test.js), [dist.test.js](../../../test/dist.test.js) dan [cli.test.js](../../../test/cli.test.js) secara serentak.
2. Jalankan `bun test` untuk mengesahkan tingkah laku komponen, pembinaan dua langkah (`dl` -> `pub`), pemasangan ketergantungan `add` dan pembinaan tapak tunjuk.
3. Jalankan `bun dev <Comp>` dan `bun dev`, kemudian buka `http://127.0.0.1:3000` dalam pelayar untuk memeriksa versi desktop (`1280x800`) dan mudah alih (`390x844`).

## 7. Semakan & Terjemahan Pelbagai Bahasa

- Semak kod berulang dan pertembungan nama kelas dengan merujuk [Spesifikasi Kod JS](../../../skill/js.md) dan [Spesifikasi Gaya & Reka Bentuk Tanpa Naik](./styl.md).
- Setelah draf akhir dokumen dan entri dalam bahasa Cina dikeSAHKAN, jalankan `bun run tran` untuk menjana versi bahasa lain secara serentak.
