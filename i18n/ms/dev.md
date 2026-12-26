# Aliran Pembangunan Komponen

Arkitektur komponen empat lapisan dan kitaran pembangunan tertutup.

## 1. Penstratifikasi & Penggunaan Semula Kod Awam

- Lapisan primitif platform [pkg/](../../pkg/)：menyimpan primitif pengkompil, masa jalan dan alat binaan, tiada tema visual atau logik perniagaan
- Lapisan alat JS tulen（`ui/<name>/`，penamaan camelCase kecil，seperti [dom](../../ui/dom/)、[key](../../ui/key/)、[lazyMount](../../ui/lazyMount/)、[link](../../ui/link/)、[outTap](../../ui/outTap/)、[router](../../ui/router/)、[rx](../../ui/rx/)、[scrollHide](../../ui/scrollHide/)、[scrollSpy](../../ui/scrollSpy/)、[store](../../ui/store/)）：menyimpan tingkah laku JS tulen dan logik alat yang boleh diguna semula merentasi komponen；tidak mengandungi `_.styl` dan `demo/`，boleh bertindak sebagai modul kelas pertama dalam `webc add`、import fail tunggal CDN，di tapak pameran dikelaskan mengikut kegunaan ke kategori seperti「Skrip Tulen」atau「Permintaan dan Penghalaan」
- Lapisan komponen gaya asas (kelas `style`, penamaan CamelCase): seperti [Lg](../../ui/Lg/) (token reka bentuk dan bahan kaca), [Bg](../../ui/Bg/) (latar belakang kanvas tanpa jahitan), [Btn](../../ui/Btn/) (sistem butang seragam), [Badge](../../ui/Badge/), [DocGrid](../../ui/DocGrid/), [Load](../../ui/Load/); `_.js` tiada sebarang eksport JS, hanya mengimport kesan sampingan `_.styl` sendiri dan komponen gaya asas
- Lapisan komponen interaksi dan kandungan (kelas `ui`, penamaan Kameel Besar) : Menggunakan semula komponen gaya asas dan modul utiliti JS tulen, mengekspor antara muka pemasangan fungsi tulen dan mengembalikan pemegang pelepasan atau set kawalan (untuk tuple berbilang pemegang, letak `unmount` di akhir, 4 item ke atas kembalikan objek bernama)
- Lapisan perakitan laman demonstrasi [site/](../../site/) : Memelihara konfigurasi halaman [site.nt](../../site/site.nt), rangka Pug dan skrip masuk; semua interaksi am, primitif dan susunatur diturunkan ke `ui/` atau `pkg/`
- Susun atur pameran kongsi [ui/_demo/](../../ui/_demo/)：direktori berawalan `_` digunakan untuk komponen `demo/` guna semula fungsi penjana data contoh dan gaya susun atur umum（seperti `.DemoRow`、`.DemoCol`、`.DemoMsg`），proses kompilasi dan pengedaran secara automatik mengabaikan direktori berawalan garis bawah

## 2. Perancah & Perancangan Direktori

- Sembah [ui/](../../ui/) komponen sedia ada dan [Indeks Komponen](./README.md#内建组件) sebelum membuat baharu; keupayaan asas yang boleh digunakan semula didahulukan untuk penggunaan semula atau pengembangan.
- Daftarkan dahulu nama dalam [kumpulan komponen](../../site/compGroup.js). Jalankan `bun new motionCurve` di direktori akar repositori untuk membentuk komponen skrip tulen camelCase kecil. Scaffold hanya menghasilkan `_.js` dan `i18n/zh/README.md`. Gantikan fungsi contoh, kemudian sahkan import bebas dan pihak pemanggil sebenar masing-masing. Boleh rujuk [ease](../../ui/ease/) dan [textSegment](../../ui/textSegment/).
- Komponen dengan gaya dan demonstrasi menggunakan penamaan PascalCase, jalankan perintah di bawah untuk menghasilkan direktori lengkap.

```sh
bun new Alert
```

- Konvensyen struktur direktori :
  - `ui/<Comp>/_.js` : Masuk utama komponen
  - `ui/<Comp>/_.styl` : Gaya komponen
  - `ui/<Comp>/demo/` : Masuk pratonton berasingan dan entri demonstrasi `demo/i18n/zh/_.nt` (`dl`/`pub` dan `add` diabaikan secara automatik)
  - `ui/<Comp>/i18n/zh/_.nt` : Entri bahasa Cina komponen (hanya meletakkan teks yang digunakan oleh badan komponen)
  - `ui/<Comp>/i18n/zh/README.md` : Dokumentasi bahasa Cina komponen
  - `ui/<Comp>/svg/` : Ikon SVG peribadi komponen (dibuat mengikut keperluan)

## 3. Menulis Logik Komponen (`ui/<Comp>/_.js`)

- Baca [Spesifikasi Kod JS](../../skill/js.md) sebelum pembangunan (fungsi tulen tanpa `class`, fungsi anak panah, pengesahan `const` digabungkan, pemboleh ubah senarai berakhir dengan `_li`, nota bahasa Inggeris).
- Nod, pertanyaan dan pembersihan — semua primitif diimport secara seragam dari [dom](../../ui/dom/) (`../dom/_.js`):
  - Kontena dan label : `$div`, `$b`, `$btn`, `$span`, `$a`, `$img`, `$scroll`, `$new`
  - Operasi dan query: `$txt`, `$cls`, `$join`, `$toggle`, `$attr`, `$get`, `$has`, `$find`, `$style`, `$add`, `$ins`, `$rm`, `$clear`
  - Peristiwa dan pelepasan: `$on`, `$esc`, `$root`, `$un` (mengagregat pelbagai fungsi pelepasan dan memastikan pembersihan idempoten), `$unPush` (hanya mengumpul pegangan pelepasan pilihan jenis fungsi)
- Larangan terus memanggil `document.createElement`; semasa membersihkan atau menggantikan nod anak senarai dinamik, gunakan `$rm` atau `$clear`, jangan bergantung kepada `.textContent = ''`, pastikan tingkah laku konsisten antara pelayar dan persekitaran ujian tanpa kepala.
- Komponen tidak dibenarkan menghantar permintaan perniagaan secara langsung. Antara muka yang diperlukan mesti dihantar mengikut kedudukan kepada `init(load, submit)`, manakala fungsi balik untuk ciri pilihan yang sama mesti dihantar sekali gus mengikut kedudukan kepada `setXxx(a, b, c)` untuk pendaftaran dan pembatalan pendaftaran keseluruhan set. Demonstrasi menyediakan data tempatan, manakala tapak rasmi perlu menyuntik fungsi balik permintaan sendiri. Rujuk [Panduan Pembangunan Komponen](../../skill/webc.md) untuk contoh lengkap.
- Komponen yang menerima senarai atau tag luaran perlu menyokong pemuat `(lang) => ...` atau menyediakan pemproses kemas kini setempat seperti `init(title, item_li)`，keadaan bebas dikemas kini melalui `setActive`，untuk memastikan perubahan disegerakkan tanpa memuat semula apabila menukar bahasa dan mengekalkan keadaan interaksi pengguna（lihat [Spesifikasi Pelbagai Bahasa dan Dokumen](./i18n.md) untuk butiran）。
- Ketergantungan merentas komponen diimport terus menggunakan laluan relatif (cth. `import '../Btn/_.js'` atau `import scrollHide from '../scrollHide/_.js'`), [dl.js](../../pkg/cli/src/cmd/dl.js) dan `webc add` akan menafsirkan ketergantungan transitif secara automatik.

## 4. Menulis Gaya & Ikon (`ui/<Comp>/_.styl`)

- Ikuti [Spesifikasi Gaya & Reka Bentuk Tanpa Jahitan](./styl.md), utamakan penggunaan semula token pemboleh ubah `Lg` dan nama kelas `Btn`/`Badge`, larangan `@import` merentas komponen.

## 5. Menulis Demonstrasi & Dokumentasi Berasingan

- Spesifikasi demonstrasi lihat [Panduan Demonstrasi & Imbangan](./demo.md), spesifikasi entri dan README lihat [Spesifikasi Pelbagai Bahasa & Dokumentasi](./i18n.md).

## 6. Pengujian & Penerimaan Visual

1. Tambahkan unit test komponen baharu di [ui.component.test.js](../../test/ui.component.test.js); jika melibatkan penambahan atau penghapusan dalam paparan `ui/` atau perubahan kebergantungan merentasi komponen, kemaskini [site.test.js](../../test/site.test.js), [dist.test.js](../../test/dist.test.js) dan [cli.test.js](../../test/cli.test.js) secara serentak.
2. Jalankan `bun test` untuk memvalidasi tingkah laku komponen, pembinaan dua langkah (`dl` -> `pub`), pemasangan dependensi `add` dan pembinaan tapak paparan.
3. Jalankan `bun dev <Comp>` dan `bun dev`, kemudian buka `http://127.0.0.1:3000` dalam pelayar web untuk memeriksa versi desktop (`1280x800`) dan versi mudah alih (`390x844`).

## 7. Semakan semula dan terjemahan pelbagai bahasa

- Rujuk [Spesifikasi Kod JS](../../skill/js.md) dan [Spesifikasi Gaya dan Reka Bentuk Mulus](./styl.md) untuk memeriksa kod berulang serta pertembungan nama kelas.
- Setelah dokumen dan entri bahasa Cina disahkan muktamad, jalankan `bun run tran` untuk menjana versi bahasa lain secara selari.
