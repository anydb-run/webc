# WebC · Kerangka Komponen Web

Sistem komponen web fungsional tanpa kerangka yang minimalis, beserta rangkaian alat untuk membangun situs statis multibahasa.

Setiap modul disimpan dalam direktori terpisah yang berisi kode sumber, gaya, entri multibahasa, dan akses pratinjau. Modul ini dapat dibangun menjadi produk ESM asli tanpa dependensi npm, yang dapat diunduh dan dimodifikasi langsung atau diimpor melalui alamat daring.

Kompiler menggunakan [Yuku](https://www.npmjs.com/package/yuku) untuk mengenali dan mengubah panggilan `$i18n`. Saat pengembangan, nama tombol diambil berdasarkan kata; saat rilis, diambil berdasarkan indeks. Saat bahasa diubah, teks antarmuka akan dimuat ulang di tempat.

## Mulai Cepat

Instal alat baris perintah global (harus menginstal [Bun](https://bun.sh/) terlebih dahulu):

```sh
bun i -g @webc.site/cli
```

Inisialisasi situs, buat komponen, pratinjau secara lokal, impor komponen publik sesuai kebutuhan, dan bangun situs statis:

```sh
# Inisialisasi situs baru di direktori workspace (kloning/pembaruan webc dan skill secara konkuren serta pembuatan symlink otomatis)
webc init my-site

# Buat scaffolding komponen baru
webc new Alert

# Jalankan pratinjau situs atau komponen tunggal (akses http://127.0.0.1:3000)
webc dev
webc dev Copy

# Unduh komponen publik beserta dependensinya ke ext/webc (tanpa mengubah package.json)
webc add Copy Toast

# Bangun paket komponen independen dalam dua langkah (dist/dl berisi kode sumber yang dapat diunduh, dist/pub untuk impor daring dan paket npm)
webc dl
webc pub

# Bangun dan Pratinjau Situs Statis
webc site --preview
```

Anda juga dapat langsung mengimpor produk hasil langkah kedua di peramban atau kode frontend (komponen gaya murni cukup diimpor untuk efek sampingnya):

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
import 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Load.js'
```

Saat mengembangkan di repositori kode sumber WebC:

```sh
bun i
bun dev
bun test
```

## Navigasi Dokumentasi

Mulai Cepat:

- [Membuat dan Mengembangkan Situs](./start/init.md): instalasi alat, inisialisasi situs, tanggung jawab direktori, dan perintah pengembangan lokal
- [Konfigurasi Situs dan Pengorganisasian Dokumentasi](./start/site.md): perutean `site.nt`, pengelompokan `index.nt` dan `name.md`, serta penimpaan templat
- [Penggunaan Ulang Komponen dan Manajemen Softlink](./start/add.md): menggunakan ulang komponen publik dan meneruskan dependensi melalui softlink dengan `webc add`

Pengembangan Komponen:

- [Alur Pengembangan Komponen](./guide/dev.md): arsitektur penggunaan ulang empat lapis, pembuatan perancah, penulisan logika, dan alur validasi
- [Gaya dan Spesifikasi Desain Tanpa Celah](./guide/styl.md): sistem dasar `Lg`/`Bg`/`Btn`, pencegahan konflik nama kelas, serta spesifikasi kaca cair
- [Panduan Penulisan dan Penyesuaian Demonstrasi](./guide/demo.md): pratinjau tanpa backend, multibahasa sesuai kebutuhan, pembaruan panas, dan daftar periksa validasi peramban
- [Multibahasa Tahap Kompilasi dan Spesifikasi Dokumentasi](./guide/i18n.md): format entri, makro `$i18n`, pembaruan sumber data dinamis, dan terjemahan otomatis dengan `webc tran`
- [Halaman Komponen](../../ui/): jelajahi semua modul yang telah dirilis dan demonstrasi interaktif waktu nyata

Pembangunan dan Kolaborasi:

- [Distribusi Komponen Dua Langkah dan Impor Daring](./ship/pack.md): `webc dl`, `webc pub`, impor URL daring, serta kompilasi entri independen
- [Pembangunan dan Penerapan Situs Statis](./ship/deploy.md): tiga mode `page`, `s3`, dan `app`, pembuatan indeks, serta pemeriksaan pra-pengiriman
- [Kolaborasi Kecerdasan Buatan dan Spesifikasi Skill](./ship/skill.md): integrasi otomatis `webc.skill`, daftar spesifikasi, dan siklus kolaborasi tertutup

## Struktur Paket dan Direktori

- [@webc.site/3d](../../pkg/3d/): kompresor shader WGSL, pemuat Rspack, dan alat verifikasi WebGPU. Lihat [dokumentasi alat tiga dimensi](../../pkg/3d/i18n/zh/README.md) untuk detailnya
- [@webc.site/cli](../../pkg/cli/): perancah, penyesuaian, terjemahan, distribusi dua langkah, pengunduhan komponen, dan baris perintah pembangunan situs. Lihat [dokumentasi baris perintah](../../pkg/cli/i18n/zh/README.md) untuk detailnya
- [@webc.site/compile](../../pkg/compile/): kompiler pohon sintaks `$i18n`, pemindai dependensi, dan validator paket bahasa `.nt`
- [@webc.site/pugc](../../pkg/pugc/): kompiler templat isomorfik Pug yang menghasilkan HTML sisi server dan modul DOM inkremental sisi peramban
- [@webc.site/rsbuild](../../pkg/rsbuild/): plugin [Rsbuild](https://rsbuild.dev/) yang mengintegrasikan verifikasi Stylus, generator panduan, dan konversi kompilasi `$i18n`
- [@webc.site/site](../../pkg/site/): mesin situs statis dan subpaket multibahasa berbasis Pug dan Markdown. Lihat [antarmuka pembangunan situs](../../pkg/site/i18n/zh/README.md) untuk detailnya

Tanggung jawab direktori:

- `ui/<nama modul>/`: semua modul tingkat pertama yang dapat dirujuk dan diunduh secara independen, dibagi menjadi alat JS murni (penamaan camelCase kecil), gaya dasar (akses efek samping gaya murni dengan PascalCase), serta komponen interaktif/tata letak/tiga dimensi (PascalCase, berisi `demo/` dan `i18n/<bahasa>/`). Daftar lengkap tersedia di [halaman komponen](../../ui/).
- `site/`: lapisan perakitan situs tampilan, yang merakit kerangka seluruh situs dan pulau interaktif berdasarkan [site.nt](../../site/site.nt) dan templat Pug.

## Spesifikasi Skill untuk Kecerdasan Buatan

Repositori spesifikasi bersama `webc.skill` memuat aturan-aturan ringkas yang ditujukan untuk agen pemrograman. Menjalankan `webc init my-site` atau `bun i` di situs turunan (yang memicu `webc hook install`) akan secara bersamaan mengkloning atau memperbarui direktori induk `../webc` dan `../skill`, lalu secara otomatis membuat tautan simbolis relatif. Daftar spesifikasi lengkap dan alur kerja kolaborasi dapat dilihat di [Kolaborasi Kecerdasan Buatan dan Spesifikasi Skill](./ship/skill.md). Sebelum pengembangan, jalankan [`./misc/compList.js`](../../misc/compList.js) di direktori root WebC untuk melihat komponen yang sudah ada.

## Pengujian dan Validasi

Jalankan `bun test` dan `bun run check` di direktori root repositori untuk mencakup penulisan ulang `$i18n` tahap kompilasi, isolasi batas dependensi, runtime komponen headless, parser Markdown/MathML, pembangunan distribusi dua langkah, serta pembangunan situs statis. Untuk penggunaan terjemahan dan penerapan, lihat [Multibahasa Tahap Kompilasi dan Spesifikasi Dokumentasi](./guide/i18n.md), [Pembangunan dan Penerapan Situs Statis](./ship/deploy.md), serta [dokumentasi baris perintah](../../pkg/cli/i18n/zh/README.md).
