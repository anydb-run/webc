# Alur pengembangan komponen

Arsitektur komponen empat lapis yang dapat digunakan kembali untuk platform Web dan Lynx, serta siklus pengembangan tertutup.

## 1. Pelapisan dan penggunaan kembali kode bersama

- Lapisan primitif platform [pkg/](../../pkg/): menyimpan pemetaan node lintas platform, reaktivitas, dan kompilator; tidak menulis tema visual atau logika bisnis
- Lapisan utilitas JS murni (`ui/<name>/`, penamaan camelCase kecil, seperti [scrollHide](../../ui/scrollHide/), [outTap](../../ui/outTap/), [key](../../ui/key/), [store](../../ui/store/), [rx](../../ui/rx/), [route](../../ui/route/)): menyimpan perilaku dan logika utilitas JS murni yang dapat digunakan kembali antarkomponen; tidak berisi `_.styl` maupun `demo/`, dapat berpartisipasi sebagai modul kelas satu dalam `webc add`, impor berkas tunggal via CDN, serta ditampilkan di kategori "Utilitas JS Murni" pada situs demonstrasi (halaman detail hanya menampilkan cara instalasi dan dokumentasi)
- Lapisan komponen gaya dasar (kelas `style`, penamaan PascalCase): seperti [Lg](../../ui/Lg/) (token desain dan material kaca), [Bg](../../ui/Bg/) (latar belakang kanvas tanpa sambungan), [Btn](../../ui/Btn/) (sistem tombol terpadu); `_.js` hanya mengimpor `_.styl` miliknya sendiri dan komponen dasar yang menjadi dependensi
- Lapisan komponen interaksi dan konten (kelas `ui`, penamaan PascalCase): menggunakan kembali komponen gaya dasar dan modul utilitas JS murni, mengekspor antarmuka pemasangan fungsi murni yang mengembalikan `unmount`
- Lapisan perakitan situs demonstrasi [site/](../../site/): hanya mempertahankan routing, pengambilan data `/ls` dan `/doc`, serta kerangka dua kolom; semua interaksi dan utilitas umum diturunkan ke `ui/`

## 2. Perancah dan perencanaan direktori

- Sebelum membuat yang baru, periksa dulu komponen yang sudah ada di [ui/](../../ui/) dan [indeks komponen](./README.md#komponen-tertanam); utamakan penggunaan kembali atau perluasan kemampuan dasar yang dapat digunakan kembali.
- Jalankan perintah untuk menghasilkan kerangka direktori; nama komponen menggunakan PascalCase:

```sh
bun new Alert
```

- Konvensi struktur direktori:
  - `ui/<Comp>/_.js`: entri utama komponen
  - `ui/<Comp>/_.styl`: gaya komponen
  - `ui/<Comp>/demo/`: entri pratinjau mandiri (diabaikan secara otomatis saat menjalankan `webc add`)
  - `ui/<Comp>/i18n/zh/_.nt`: entri bahasa Mandarin (dibuat jika terdapat teks)
  - `ui/<Comp>/i18n/zh/README.md`: dokumentasi penjelasan berbahasa Mandarin
  - `ui/<Comp>/svg/`: ikon SVG khusus komponen (dibuat sesuai kebutuhan)

## 3. Menulis logika komponen (`ui/<Comp>/_.js`)

- Sebelum pengembangan, baca [spesifikasi kode JS](../../skill/js.md) (fungsi murni tanpa `class`, fungsi panah, penggabungan deklarasi `const`, variabel daftar diakhiri `_li`, komentar berbahasa Inggris).
- Node dan peristiwa diimpor secara terpadu sebagai primitif dari `@webc.site/web`:
  - Wadah dan tag: `$div`, `$b`, `$btn`, `$span`, `$a`, `$img`, `$scroll`, `$new`
  - Operasi dan pengikatan: `$txt`, `$cls`, `$toggle`, `$attr`, `$style`, `$add`, `$ins`, `$rm`, `$on`, `$root`, `$esc`
- Dilarang memanggil `document.createElement` secara langsung; saat membersihkan atau mengganti subnode daftar dinamis, gunakan `$rm` dan jangan mengandalkan `.textContent = ''` untuk memastikan perilaku yang konsisten di Web, Lynx, dan lingkungan pengujian headless.
- Antarmuka data harus terpisah dari backend; pengambilan data dan callback status diteruskan melalui parameter. Komponen yang menerima daftar atau opsi eksternal harus mendukung pemuat `(lang) => ...` atau menyediakan penangan pembaruan `setList`/`setOpts` agar perubahan dapat tersinkronisasi tanpa penyegaran saat beralih bahasa (lihat [spesifikasi multibahasa dan dokumentasi](./i18n.md) untuk detailnya).
- Dependensi antarkomponen diimpor langsung menggunakan jalur relatif (misalnya `import '../Btn/_.js'` atau `import scrollHide from '../scrollHide/_.js'`); [dl.js](../../pkg/cli/src/cmd/dl.js) dan `webc add` akan otomatis menganalisis dependensi transitif.

## 4. Menulis gaya dan ikon (`ui/<Comp>/_.styl`)

- Ikuti [spesifikasi desain gaya dan tanpa sambungan](./styl.md), utamakan penggunaan kembali token variabel `Lg` dan nama kelas `Btn`, serta dilarang `@import` lintas komponen.

## 5. Menulis demonstrasi mandiri dan dokumentasi

- Spesifikasi demonstrasi lihat [pedoman demonstrasi dan debugging](./demo.md); spesifikasi entri dan README lihat [spesifikasi multibahasa dan dokumentasi](./i18n.md).

## 6. Pengujian dan verifikasi visual

1. Tambahkan pengujian unit untuk komponen baru di [ui.components.test.js](../../test/ui.components.test.js); jika terdapat penambahan atau penghapusan di direktori `ui/` atau perubahan dependensi antarkomponen, perbarui secara sinkron [site.test.js](../../test/site.test.js), [dist.test.js](../../test/dist.test.js), dan [cli.test.js](../../test/cli.test.js).
2. Jalankan `bun test` untuk memverifikasi perilaku komponen, proses build dua tahap (`dl` -> `pub`), instalasi dependensi `add`, serta build situs demonstrasi.
3. Jalankan `bun dev <Comp>` dan `bun dev`, lalu buka `http://127.0.0.1:3000` di peramban untuk memeriksa tampilan desktop (`1280x800`) dan seluler (`390x844`); jika perlu memverifikasi sisi Lynx, ikuti [pedoman debugging lintas platform Lynx](./lynx.md).

## 7. Pemeriksaan ulang dan penerjemahan multibahasa

- Periksa ulang kode duplikat dan konflik nama kelas dengan merujuk pada [spesifikasi kode JS](../../skill/js.md) dan [spesifikasi desain gaya dan tanpa sambungan](./styl.md).
- Setelah dokumen dan entri bahasa Mandarin dipastikan final, jalankan `bun run tran` untuk secara sinkron menghasilkan versi bahasa lainnya.
