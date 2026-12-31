# Alur pengembangan komponen

Arsitektur komponen yang dapat digunakan kembali dalam empat lapis dan siklus pengembangan tertutup.

## 1. Pelapisan dan penggunaan kembali kode umum

- Lapisan primitif platform [pkg/](../../../pkg/): menyimpan primitif kompilator, runtime, dan alat build; tidak menulis tema visual atau logika bisnis
- Lapisan utilitas JS murni (`ui/<name>/`, penamaan camelCase kecil, seperti [dom](../../../ui/dom/), [key](../../../ui/key/), [lazyMount](../../../ui/lazyMount/), [link](../../../ui/link/), [outTap](../../../ui/outTap/), [router](../../../ui/router/), [rx](../../../ui/rx/), [scrollHide](../../../ui/scrollHide/), [scrollSpy](../../../ui/scrollSpy/), [store](../../../ui/store/)): menyimpan perilaku dan logika utilitas JS murni yang dapat digunakan kembali antarkomponen; tidak berisi `_.styl` atau `demo/`, dapat menjadi modul kelas satu yang berpartisipasi dalam `webc add` dan impor berkas tunggal CDN; di situs demonstrasi, dikelompokkan berdasarkan kegunaan ke kategori seperti "skrip murni" atau "permintaan dan perutean"
- Lapisan komponen gaya dasar (kelas `style`, penamaan PascalCase): seperti [Lg](../../../ui/Lg/) (token desain dan material kaca), [Bg](../../../ui/Bg/) (latar belakang kanvas tanpa sambungan), [Btn](../../../ui/Btn/) (sistem tombol terpadu), [Badge](../../../ui/Badge/), [DocGrid](../../../ui/DocGrid/), [Load](../../../ui/Load/); `_.js` tidak memiliki ekspor JS apa pun, hanya melakukan impor efek samping untuk `_.styl` sendiri dan komponen gaya dasar
- Lapisan komponen interaksi dan konten (kelas `ui`, penamaan PascalCase): menggunakan kembali komponen gaya dasar dan modul utilitas JS murni, mengekspor antarmuka pemasangan fungsi murni dan mengembalikan handle pelepasan atau kumpulan kontrol (pada tuple multi-handle, `unmount` diletakkan di akhir; jika 4 item atau lebih, kembalikan objek bernama)
- Lapisan perakitan situs demonstrasi [site/](../../../site/): mempertahankan konfigurasi halaman [site.nt](../../../site/site.nt), kerangka Pug, dan skrip entri; interaksi umum, primitif, dan tata letak semua diturunkan ke `ui/` atau `pkg/`
- Tata letak demonstrasi bersama [ui/_demo/](../../../ui/_demo/): direktori berawalan `_` digunakan untuk fungsi pembangkit data contoh dan gaya tata letak umum yang dapat digunakan kembali oleh `demo/` komponen (seperti `.DemoRow`, `.DemoCol`, `.DemoMsg`); proses kompilasi dan distribusi secara otomatis mengabaikan direktori berawalan garis bawah

## 2. Kerangka kerja dan perencanaan direktori

- Sebelum membuat yang baru, periksa terlebih dahulu komponen yang sudah ada di [ui/](../../../ui/) dan [Pemeriksaan Cepat Komponen](../../../skill/ls.md); utamakan penggunaan kembali atau perluasan kemampuan dasar yang dapat digunakan kembali.
- Kerangka kerja secara otomatis memperbarui [kelompok komponen](../../../site/compGroup.js). Utilitas camelCase kecil dimasukkan ke `cat_js`, komponen PascalCase dimasukkan ke `cat_ui`; Anda juga dapat menggunakan `--cat` untuk menentukan kelompok yang sudah ada. Jalankan `bun new motionCurve` di direktori root repositori untuk membuat komponen skrip murni camelCase kecil. Kerangka kerja hanya menghasilkan `_.js` dan `i18n/zh/README.md`. Ganti fungsi contoh, lalu verifikasi secara terpisah impor mandiri dan pemanggilan oleh pihak yang benar-benar memanggil. Anda dapat merujuk pada [ease](../../../ui/ease/) dan [textSegment](../../../ui/textSegment/).
- Komponen yang menyertakan gaya dan demonstrasi menggunakan penamaan PascalCase; jalankan perintah berikut untuk menghasilkan direktori lengkap.

```sh
bun new Alert
```

- Konvensi struktur direktori:
  - `ui/<Comp>/_.js`: entri utama komponen
  - `ui/<Comp>/_.styl`: gaya komponen
  - `ui/<Comp>/demo/`: entri pratinjau mandiri dan entri demonstrasi `demo/i18n/zh/_.nt` (`dl`/`pub` dan `add` diabaikan secara otomatis)
  - `ui/<Comp>/i18n/zh/_.nt`: entri bahasa Mandarin komponen (hanya memuat teks yang digunakan oleh komponen itu sendiri)
  - `ui/<Comp>/i18n/zh/README.md`: dokumentasi penjelasan bahasa Mandarin komponen
  - `ui/<Comp>/svg/`: ikon SVG yang digunakan sendiri oleh komponen (buat sesuai kebutuhan)

## 3. Menulis logika komponen (`ui/<Comp>/_.js`)

- Sebelum pengembangan, baca [Spesifikasi Kode JS](../../../skill/js.md) (fungsi murni tanpa `class`, fungsi panah, penggabungan deklarasi `const`, variabel daftar diakhiri dengan `_li`, komentar dalam bahasa Inggris).
- Node, kueri, dan pembersihan semuanya diimpor secara terpadu dari [dom](../../../ui/dom/) (`../dom/_.js`):
  - Kontainer dan tag: `$div`, `$b`, `$btn`, `$span`, `$a`, `$img`, `$scroll`, `$new`
  - Operasi dan kueri: `$txt`, `$cls`, `$join`, `$toggle`, `$attr`, `$get`, `$has`, `$find`, `$style`, `$add`, `$ins`, `$rm`, `$clear`
  - Event dan pelepasan: `$on`, `$esc`, `$root`, `$un` (mengumpulkan beberapa fungsi pelepasan dan memastikan pembersihan idempoten), `$unPush` (hanya mengumpulkan handle pelepasan opsional bertipe fungsi)
- Dilarang memanggil `document.createElement` secara langsung; saat membersihkan atau mengganti subnode daftar dinamis, gunakan `$rm` atau `$clear`, jangan mengandalkan `.textContent = ''`, untuk memastikan perilaku konsisten di peramban dan lingkungan pengujian headless.
- Komponen dilarang mengirimkan permintaan bisnis secara langsung. Antarmuka yang diperlukan diteruskan ke `init(load, submit)` berdasarkan urutan; fungsi balik dari satu fitur opsional yang sama diteruskan sekaligus berdasarkan urutan ke `setXxx(a, b, c)`, didaftarkan dan dicabut secara per grup. Demonstrasi menyediakan data lokal, sedangkan situs produksi menyuntikkan fungsi balik permintaan sendiri. Contoh lengkap dapat dilihat di [Panduan Pengembangan Komponen](../../../skill/webc.md).
- Komponen yang menerima daftar atau tag eksternal harus mendukung loader `(lang) => ...` atau menyediakan handle pembaruan di tempat seperti `init(title, item_li)`. Status independen diperbarui melalui `setActive` untuk memastikan perubahan tersinkronisasi tanpa refresh saat beralih bahasa serta mempertahankan status interaksi pengguna (lihat [Spesifikasi Multibahasa dan Dokumentasi](./i18n.md) untuk detailnya).
- Dependensi antarkomponen langsung diimpor dengan jalur relatif (misalnya `import '../Btn/_.js'` atau `import scrollHide from '../scrollHide/_.js'`). [dl.js](../../../pkg/cli/src/cmd/dl.js) dan `webc add` akan secara otomatis memarsing dependensi transitif.

## 4. Menulis gaya dan ikon (`ui/<Comp>/_.styl`)

- Ikuti [Spesifikasi Desain Gaya dan Tanpa Celah](./styl.md), utamakan penggunaan ulang token variabel `Lg` dan nama kelas `Btn`/`Badge`, dan larang `@import` lintas komponen.

## 5. Menulis demo dan dokumentasi independen

- Spesifikasi demo tercantum di [Panduan Demo dan Debugging](./demo.md), sedangkan spesifikasi entri dan README ada di [Spesifikasi Multibahasa dan Dokumentasi](./i18n.md).

## 6. Pengujian dan verifikasi visual

1. Tambahkan pengujian unit untuk komponen baru di [ui.component.test.js](../../../test/ui.component.test.js); jika ada penambahan atau penghapusan di direktori `ui/` atau perubahan dependensi lintas komponen, perbarui secara sinkron [site.test.js](../../../test/site.test.js), [dist.test.js](../../../test/dist.test.js), dan [cli.test.js](../../../test/cli.test.js).
2. Jalankan `bun test` untuk memverifikasi perilaku komponen, proses build dua tahap (`dl` -> `pub`), instalasi dependensi `add`, serta build situs demonstrasi.
3. Jalankan `bun dev <Comp>` dan `bun dev`, lalu buka `http://127.0.0.1:3000` di browser untuk memeriksa tampilan desktop (`1280x800`) dan seluler (`390x844`).

## 7. Peninjauan ulang dan penerjemahan multibahasa

- Periksa ulang kode duplikat dan konflik nama kelas dengan merujuk [Spesifikasi Kode JS](../../../skill/js.md) dan [Spesifikasi Desain Gaya dan Tanpa Celah](./styl.md).
- Setelah dokumen dan entri dalam bahasa Mandarin dipastikan final, jalankan `bun run tran` untuk secara sinkron menghasilkan versi bahasa lainnya.
