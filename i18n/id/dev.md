# Alur Pengembangan Komponen

Arsitektur komponen berulang empat lapisan dengan siklus pengembangan tertutup.

## 1. Pelapisan & Pemanfaatan Ulang Kode Bersama

- Lapisan primitif platform [pkg/](../../pkg/): menyimpan primitif DOM, reaktivitas, kompilator, dan alat build; tidak memuat tema visual atau logika bisnis
- Lapisan alat JS murni (`ui/<name>/`, penamaan camelCase kecil, seperti [key](../../ui/key/), [lazyMount](../../ui/lazyMount/), [link](../../ui/link/), [outTap](../../ui/outTap/), [pjax](../../ui/pjax/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [scrollSpy](../../ui/scrollSpy/), [store](../../ui/store/)): menyimpan perilaku dan logika alat JS murni yang dapat digunakan ulang lintas komponen; tidak mencakup `_.styl` dan `demo/`, dapat berpartisipasi sebagai modul tingkat pertama dalam `webc add`, impor file tunggal CDN, serta tampilan kategori "Alat JS Murni" di situs showcase
- Lapisan komponen gaya dasar (kelas `style`, penamaan PascalCase): seperti [Lg](../../ui/Lg/) (token desain dan material kaca), [Bg](../../ui/Bg/) (latar belakang kanvas mulus), [Btn](../../ui/Btn/) (sistem tombol terpadu), [Badge](../../ui/Badge/), [DocGrid](../../ui/DocGrid/), [Load](../../ui/Load/); `_.js` tidak memiliki ekspor JS apa pun, hanya melakukan impor efek samping dari `_.styl` miliknya sendiri dan komponen gaya dasar
- Lapisan komponen interaksi dan konten (kelas `ui`, penamaan PascalCase): menggunakan ulang komponen gaya dasar dan modul alat JS murni, mengekspor antarmuka mount fungsi murni dan mengembalikan handle unmount atau kumpulan kontrol (ketika tuple multi-handle, `unmount` ditempatkan di akhir; 4 item atau lebih mengembalikan objek bernama)
- Lapisan perakitan situs showcase [site/](../../site/): menyimpan konfigurasi halaman [site.nt](../../site/site.nt), kerangka Pug dan skrip entri; interaksi umum, primitive, dan tata letak semuanya diturunkan ke `ui/` atau `pkg/`
- Tata letak demo bersama [ui/_demo/](../../ui/_demo/): direktori berawalan `_` hanya digunakan untuk `demo/` komponen menggunakan ulang gaya tata letak umum (seperti `.DemoRow`, `.DemoCol`, `.DemoMsg`); proses kompilasi dan distribusi mengabaikan secara otomatis direktori berawalan underscore

## 2. Scaffolding dan Perencanaan Direktori

- Sebelum membuat baru, periksa dulu komponen yang ada di [ui/](../../ui/) dan [Indeks Komponen](./README.md#内置组件); kemampuan dasar yang dapat digunakan ulang diprioritaskan untuk digunakan ulang atau diperluas.
- Jalankan perintah untuk menghasilkan kerangka direktori; nama komponen menggunakan PascalCase:

```sh
bun new Alert
```

- Konvensi struktur direktori:
  - `ui/<Comp>/_.js`: entri utama komponen
  - `ui/<Comp>/_.styl`: gaya komponen
  - `ui/<Comp>/demo/`: entri pratinjau independen dan entri demo `demo/i18n/zh/_.nt` (`dl`/`pub` dan `add` mengabaikan secara otomatis)
  - `ui/<Comp>/i18n/zh/_.nt`: entri bahasa China komponen (hanya menyimpan teks yang digunakan oleh komponen itu sendiri)
  - `ui/<Comp>/i18n/zh/README.md`: dokumentasi penjelasan bahasa China komponen
  - `ui/<Comp>/svg/`: ikon SVG khusus komponen (dibuat sesuai kebutuhan)

## 3. Menulis Logika Komponen (`ui/<Comp>/_.js`)

- Sebelum pengembangan, baca [Pedoman Kode JS](../../skill/js.md) (fungsi murni tanpa `class`, fungsi panah, penggabungan deklarasi `const`, variabel list berakhiran `_li`, komentar dalam bahasa Inggris).
- Node, kueri, dan pembersihan secara seragam mengimpor primitif dari [dom](../../ui/dom/) (`../dom/_.js`):
  - Container dan tag: `$div`, `$b`, `$btn`, `$span`, `$a`, `$img`, `$scroll`, `$new`
  - Operasi dan kueri: `$txt`, `$cls`, `$toggle`, `$attr`, `$get`, `$has`, `$find`, `$style`, `$add`, `$ins`, `$rm`, `$clear`
  - Peristiwa dan unmount: `$on`, `$esc`, `$root`, `$un` (mengagregasi beberapa fungsi unmount dan menjamin pembersihan yang idempoten)
- Dilarang memanggil `document.createElement` secara langsung; saat membersihkan atau mengganti node anak daftar dinamis, gunakan `$rm` atau `$clear`, jangan bergantung pada `.textContent = ''`, untuk menjamin perilaku konsisten di lingkungan browser dan pengujian headless.
- Antarmuka data dipisahkan dari backend; pengambilan data dan callback status diberikan melalui parameter. Komponen yang menerima daftar atau label eksternal harus mendukung loader `(lang) => ...` atau menyediakan handle pembaruan in-place seperti `setList`/`setLabels`/`setTitle`, untuk memastikan perubahan sinkron tanpa reload saat berpindah bahasa dan mempertahankan status interaksi pengguna (lihat [Pedoman Multibahasa dan Dokumentasi](./i18n.md) untuk detail).
- Ketergantungan lintas komponen diimpor langsung menggunakan path relatif (misalnya `import '../Btn/_.js'` atau `import scrollHide from '../scrollHide/_.js'`); [dl.js](../../pkg/cli/src/cmd/dl.js) dan `webc add` akan menganalisis ketergantungan transitif secara otomatis.

## 4. Menulis Gaya dan Ikon (`ui/<Comp>/_.styl`)

- Ikuti [Pedoman Gaya dan Desain Mulus](./styl.md); prioritaskan penggunaan ulang token variabel `Lg` dan nama kelas `Btn`/`Badge`, `@import` lintas komponen dilarang.

## 5. Menulis Demo dan Dokumentasi Independen

- Pedoman demo lihat [Panduan Demo dan Debugging](./demo.md); pedoman entri dan README lihat [Pedoman Multibahasa dan Dokumentasi](./i18n.md).

## 6. Pengujian dan Penerimaan Visual

1. Tambahkan pengujian unit komponen baru di [ui.components.test.js](../../test/ui.components.test.js); saat ada penambahan/penghapusan direktori `ui/` atau perubahan ketergantungan lintas komponen, perbarui secara sinkron [site.test.js](../../test/site.test.js), [dist.test.js](../../test/dist.test.js), dan [cli.test.js](../../test/cli.test.js).
2. Jalankan `bun test` untuk memvalidasi perilaku komponen, build dua tahap (`dl` -> `pub`), instalasi dependensi `add`, dan build situs demo.
3. Jalankan `bun dev <Comp>` dan `bun dev`, lalu buka `http://127.0.0.1:3000` di browser untuk memeriksa tampilan desktop (`1280x800`) dan mobile (`390x844`).

## 7. Tinjauan Ulang dan Penerjemahan Multibahasa

- Tinjau ulang kode duplikat dan konflik nama class berdasarkan [Spesifikasi Kode JS](../../skill/js.md) dan [Spesifikasi Gaya dan Desain Seamless](./styl.md).
- Setelah dokumen dan entri berbahasa Tiongkok dikonfirmasi final, jalankan `bun run tran` untuk menghasilkan versi bahasa lainnya secara sinkron.
