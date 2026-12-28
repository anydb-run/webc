# Alur Pengembangan Komponen

Arsitektur komponen berulang empat lapisan dengan siklus pengembangan tertutup.

## 1. Pelapisan & Pemanfaatan Ulang Kode Bersama

- Lapisan primitif platform [pkg/](../../pkg/): menyimpan primitif kompilator, runtime, dan alat build; tidak menulis tema visual atau logika bisnis
- Lapisan utilitas JS murni (`ui/<name>/`, penamaan camelCase kecil, seperti [dom](../../ui/dom/), [key](../../ui/key/), [lazyMount](../../ui/lazyMount/), [link](../../ui/link/), [outTap](../../ui/outTap/), [router](../../ui/router/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [scrollSpy](../../ui/scrollSpy/), [store](../../ui/store/)): menyimpan perilaku dan logika utilitas JS murni yang digunakan lintas komponen; tidak memuat `_.styl` dan `demo/`, dapat berpartisipasi sebagai modul kelas satu dalam `webc add` serta impor file tunggal via CDN, dan di situs pameran dikelompokkan menurut kegunaannya ke dalam kategori seperti «Skrip Murni» atau «Permintaan dan Rute»
- Lapisan komponen gaya dasar (kelas `style`, penamaan PascalCase): seperti [Lg](../../ui/Lg/) (token desain dan material kaca), [Bg](../../ui/Bg/) (latar belakang kanvas mulus), [Btn](../../ui/Btn/) (sistem tombol terpadu), [Badge](../../ui/Badge/), [DocGrid](../../ui/DocGrid/), [Load](../../ui/Load/); `_.js` tidak memiliki ekspor JS apa pun, hanya melakukan impor efek samping dari `_.styl` miliknya sendiri dan komponen gaya dasar
- Lapisan komponen interaksi dan konten (kelas `ui`, penamaan PascalCase): menggunakan ulang komponen gaya dasar dan modul alat JS murni, mengekspor antarmuka mount fungsi murni dan mengembalikan handle unmount atau kumpulan kontrol (ketika tuple multi-handle, `unmount` ditempatkan di akhir; 4 item atau lebih mengembalikan objek bernama)
- Lapisan perakitan situs showcase [site/](../../site/): menyimpan konfigurasi halaman [site.nt](../../site/site.nt), kerangka Pug dan skrip entri; interaksi umum, primitive, dan tata letak semuanya diturunkan ke `ui/` atau `pkg/`
- Tata letak demo bersama [ui/_demo/](../../ui/_demo/): direktori berawalan `_` digunakan oleh `demo/` komponen untuk memakai ulang fungsi pembuat data contoh dan gaya tata letak bersama (seperti `.DemoRow`, `.DemoCol`, `.DemoMsg`); alur kompilasi dan distribusi secara otomatis mengabaikan direktori berawalan garis bawah

## 2. Scaffolding dan Perencanaan Direktori

- Sebelum membuat baru, periksa dulu komponen yang ada di [ui/](../../ui/) dan [Indeks Komponen](./README.md#内置组件); kemampuan dasar yang dapat digunakan ulang diprioritaskan untuk digunakan ulang atau diperluas.
- Pertama, daftarkan nama di [Grup Komponen](../../site/compGroup.js). Jalankan `bun new motionCurve` di direktori akar repositori untuk membuat komponen skrip murni camelCase. Scaffolding hanya menghasilkan `_.js` dan `i18n/zh/README.md`. Ganti fungsi contoh, lalu verifikasi impor mandiri dan pemanggil sebenarnya secara terpisah. Lihat juga [ease](../../ui/ease/) dan [textSegment](../../ui/textSegment/).
- Komponen dengan gaya dan demo menggunakan penamaan PascalCase, jalankan perintah berikut untuk menghasilkan struktur direktori lengkap.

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
  - Operasi dan Kueri：`$txt`、`$cls`、`$join`、`$toggle`、`$attr`、`$get`、`$has`、`$find`、`$style`、`$add`、`$ins`、`$rm`、`$clear`
  - Peristiwa dan Pelepasan：`$on`、`$esc`、`$root`、`$un`（mengagregasi beberapa fungsi pelepasan dan menjamin pembersihan idempoten）、`$unPush`（hanya mengumpulkan handle pelepasan opsional bertipe fungsi）
- Dilarang memanggil `document.createElement` secara langsung; saat membersihkan atau mengganti node anak daftar dinamis, gunakan `$rm` atau `$clear`, jangan bergantung pada `.textContent = ''`, untuk menjamin perilaku konsisten di lingkungan browser dan pengujian headless.
- Komponen tidak boleh mengirim permintaan bisnis secara langsung. Antarmuka yang wajib harus diteruskan ke `init(load, submit)` berdasarkan urutan, sedangkan callback untuk fungsi opsional yang sama harus diteruskan sekaligus ke `setXxx(a, b, c)` berdasarkan urutan, untuk melakukan registrasi dan unregistrasi secara keseluruhan. Demo menyediakan data lokal, sedangkan situs produksi harus menyuntikkan callback permintaan sendiri. Contoh lengkap dapat dilihat di [Panduan Pengembangan Komponen](../../skill/webc.md).
- Komponen yang menerima daftar atau tag eksternal harus mendukung loader `(lang) => ...` atau menyediakan handle pembaruan di tempat seperti `init(title, item_li)`; status independen diperbarui melalui `setActive`, memastikan perubahan tersinkron tanpa refresh saat berganti bahasa serta status interaksi pengguna tetap terjaga (detailnya lihat [Spesifikasi Multibahasa dan Dokumentasi](./i18n.md)).
- Ketergantungan lintas komponen diimpor langsung menggunakan path relatif (misalnya `import '../Btn/_.js'` atau `import scrollHide from '../scrollHide/_.js'`); [dl.js](../../pkg/cli/src/cmd/dl.js) dan `webc add` akan menganalisis ketergantungan transitif secara otomatis.

## 4. Menulis Gaya dan Ikon (`ui/<Comp>/_.styl`)

- Ikuti [Pedoman Gaya dan Desain Mulus](./styl.md); prioritaskan penggunaan ulang token variabel `Lg` dan nama kelas `Btn`/`Badge`, `@import` lintas komponen dilarang.

## 5. Menulis Demo dan Dokumentasi Independen

- Pedoman demo lihat [Panduan Demo dan Debugging](./demo.md); pedoman entri dan README lihat [Pedoman Multibahasa dan Dokumentasi](./i18n.md).

## 6. Pengujian dan Penerimaan Visual

1. Lengkapi pengujian unit untuk komponen baru di [ui.component.test.js](../../test/ui.component.test.js); apabila terdapat penambahan atau penghapusan di direktori `ui/` atau perubahan dependensi lintas-komponen, perbarui secara bersamaan [site.test.js](../../test/site.test.js), [dist.test.js](../../test/dist.test.js), dan [cli.test.js](../../test/cli.test.js).
2. Jalankan `bun test` untuk memvalidasi perilaku komponen, build dua tahap (`dl` -> `pub`), instalasi dependensi `add`, dan build situs demo.
3. Jalankan `bun dev <Comp>` dan `bun dev`, lalu buka `http://127.0.0.1:3000` di browser untuk memeriksa tampilan desktop (`1280x800`) dan mobile (`390x844`).

## 7. Tinjauan Ulang dan Penerjemahan Multibahasa

- Tinjau ulang kode duplikat dan konflik nama class berdasarkan [Spesifikasi Kode JS](../../skill/js.md) dan [Spesifikasi Gaya dan Desain Seamless](./styl.md).
- Setelah dokumen dan entri berbahasa Tiongkok dikonfirmasi final, jalankan `bun run tran` untuk menghasilkan versi bahasa lainnya secara sinkron.
