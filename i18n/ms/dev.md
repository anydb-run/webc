# Aliran Pembangunan Komponen

Arkitektur komponen empat lapisan dan kitaran pembangunan tertutup.

## 1. Penstratifikasi & Penggunaan Semula Kod Awam

- Lapisan primitif platform [pkg/](../../pkg/) : Menyimpan primitif DOM, reaktiviti, pengkompaian dan alat pembinaan; tidak mengandungi tema visual atau logik perniagaan
- Lapisan utiliti JS tulen (`ui/<name>/`, penamaan kameel kecil, cth. [key](../../ui/key/), [lazyMount](../../ui/lazyMount/), [link](../../ui/link/), [outTap](../../ui/outTap/), [pjax](../../ui/pjax/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [scrollSpy](../../ui/scrollSpy/), [store](../../ui/store/)) : Menyimpan tingkah laku dan logik utiliti JS tulen untuk penggunaan semula merentas komponen; tidak mengandungi `_.styl` dan `demo/`, boleh berperanan sebagai modul kelas satu dalam `webc add`, import fail tunggal CDN dan paparan di bawah kategori "Utiliti JS Tulen" di laman demonstrasi
- Lapisan komponen gaya asas (kelas `style`, penamaan CamelCase): seperti [Lg](../../ui/Lg/) (token reka bentuk dan bahan kaca), [Bg](../../ui/Bg/) (latar belakang kanvas tanpa jahitan), [Btn](../../ui/Btn/) (sistem butang seragam), [Badge](../../ui/Badge/), [DocGrid](../../ui/DocGrid/), [Load](../../ui/Load/); `_.js` tiada sebarang eksport JS, hanya mengimport kesan sampingan `_.styl` sendiri dan komponen gaya asas
- Lapisan komponen interaksi dan kandungan (kelas `ui`, penamaan Kameel Besar) : Menggunakan semula komponen gaya asas dan modul utiliti JS tulen, mengekspor antara muka pemasangan fungsi tulen dan mengembalikan pemegang pelepasan atau set kawalan (untuk tuple berbilang pemegang, letak `unmount` di akhir, 4 item ke atas kembalikan objek bernama)
- Lapisan perakitan laman demonstrasi [site/](../../site/) : Memelihara konfigurasi halaman [site.nt](../../site/site.nt), rangka Pug dan skrip masuk; semua interaksi am, primitif dan susunatur diturunkan ke `ui/` atau `pkg/`
- Susunatur demonstrasi berkongsi [ui/_demo/](../../ui/_demo/) : Direktori berawalan `_` hanya untuk penggunaan semula gaya susunatur awam oleh `demo/` komponen (cth. `.DemoRow`, `.DemoCol`, `.DemoMsg`); aliran pengkompaian dan pengedaran secara automatik mengabaikan direktori berawalan garisan bawah

## 2. Perancah & Perancangan Direktori

- Sembah [ui/](../../ui/) komponen sedia ada dan [Indeks Komponen](./README.md#内建组件) sebelum membuat baharu; keupayaan asas yang boleh digunakan semula didahulukan untuk penggunaan semula atau pengembangan.
- Laksanakan perintah untuk menjana rangka direktori, nama komponen menggunakan Kameel Besar (PascalCase) :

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
  - Operasi dan pertanyaan : `$txt`, `$cls`, `$toggle`, `$attr`, `$get`, `$has`, `$find`, `$style`, `$add`, `$ins`, `$rm`, `$clear`
  - Peristiwa dan pelepasan : `$on`, `$esc`, `$root`, `$un` (mengagregat beberapa fungsi pelepasan dan menjamin pembersihan idempoten)
- Larangan terus memanggil `document.createElement`; semasa membersihkan atau menggantikan nod anak senarai dinamik, gunakan `$rm` atau `$clear`, jangan bergantung kepada `.textContent = ''`, pastikan tingkah laku konsisten antara pelayar dan persekitaran ujian tanpa kepala.
- Antara muka data dipisahkan dari hujung belakang; pemulangan data dan callback status dilewatkan melalui parameter; komponen yang menerima senarai atau label luaran mesti menyokong pemuat `(lang) => ...` atau menyediakan pemegang kemas kini tempat seperti `setList`/`setLabels`/`setTitle`, memastikan pertukaran bahasa mengemas kini secara serentak tanpa muat semula dan mengekalkan keadaan interaksi pengguna (lihat [Spesifikasi Pelbagai Bahasa & Dokumentasi](./i18n.md)).
- Ketergantungan merentas komponen diimport terus menggunakan laluan relatif (cth. `import '../Btn/_.js'` atau `import scrollHide from '../scrollHide/_.js'`), [dl.js](../../pkg/cli/src/cmd/dl.js) dan `webc add` akan menafsirkan ketergantungan transitif secara automatik.

## 4. Menulis Gaya & Ikon (`ui/<Comp>/_.styl`)

- Ikuti [Spesifikasi Gaya & Reka Bentuk Tanpa Jahitan](./styl.md), utamakan penggunaan semula token pemboleh ubah `Lg` dan nama kelas `Btn`/`Badge`, larangan `@import` merentas komponen.

## 5. Menulis Demonstrasi & Dokumentasi Berasingan

- Spesifikasi demonstrasi lihat [Panduan Demonstrasi & Imbangan](./demo.md), spesifikasi entri dan README lihat [Spesifikasi Pelbagai Bahasa & Dokumentasi](./i18n.md).

## 6. Pengujian & Penerimaan Visual

1. Kemas kini [ui.components.test.js](../../test/ui.components.test.js) dengan ujian unit komponen baharu; apabila melibatkan penambahan atau peniangan direktori `ui/` atau perubahan ketergantungan merentas komponen, kemas kini [site.test.js](../../test/site.test.js), [dist.test.js](../../test/dist.test.js) dan [cli.test.js](../../test/cli.test.js) secara serentak.
2. Jalankan `bun test` untuk memvalidasi tingkah laku komponen, pembinaan dua langkah (`dl` -> `pub`), pemasangan dependensi `add` dan pembinaan tapak paparan.
3. Jalankan `bun dev <Comp>` dan `bun dev`, kemudian buka `http://127.0.0.1:3000` dalam pelayar web untuk memeriksa versi desktop (`1280x800`) dan versi mudah alih (`390x844`).

## 7. Semakan semula dan terjemahan pelbagai bahasa

- Rujuk [Spesifikasi Kod JS](../../skill/js.md) dan [Spesifikasi Gaya dan Reka Bentuk Mulus](./styl.md) untuk memeriksa kod berulang serta pertembungan nama kelas.
- Setelah dokumen dan entri bahasa Cina disahkan muktamad, jalankan `bun run tran` untuk menjana versi bahasa lain secara selari.
