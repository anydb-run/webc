# Antarmuka Pembangun Situs

Membangun konfigurasi situs, dokumen Markdown, demo komponen, dan sumber daya publik menjadi situs statis yang dapat dideploy, sekaligus menghasilkan interactive island yang dimuat sesuai kebutuhan, paket bahasa, peta situs, dan ikon. Mendukung tiga mode: `page`, `app`, dan `s3`.

Impor `init` dari `@webc.site/site`, lalu masukkan direktori root proyek. Setiap `init(cwd)` membuat tugas independen. Panggil `setXxx` sesuai kebutuhan, kemudian jalankan `await job.build()`. Secara default membaca `site/site.nt` dengan mode build `page`. Semua metode konfigurasi mengembalikan tugas saat ini dan dapat dipanggil secara berantai.

## Penggunaan

Contoh diambil dari [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/site/examples/basic.js):

```js
import { init } from '@webc.site/site'

// Membangun output halaman statis, tanpa menjalankan terjemahan dan penulisan riwayat
const job = init(process.cwd())
    .setMode('page')
    .setOut('dist/site')
    .setTran(false)
    .setWriteHistory(false),
  { out_dir, page_count } = await job.build()

console.log(out_dir, page_count)
```

## Metode Tugas

### Input dan Mode Build

- `init(cwd = process.cwd())` membuat tugas build independen.
- `setConf(path)` menentukan file konfigurasi situs; jika dilewati, membaca `site/site.nt`.
- `setSiteDir(dir)` menentukan direktori situs, default `site`.
- `setUiDir(dir)` menentukan direktori komponen; jika dilewati, menggunakan `ui_dir` atau `ui` dari konfigurasi.
- `setFromLang(lang)` menentukan bahasa sumber; jika dilewati, menggunakan `from` atau `zh` dari konfigurasi.
- `setMode(mode)` memilih `page`, `app`, atau `s3`, default `page`.
- `setOut(dir)` menentukan direktori root output; jika dilewati, menggunakan `out` dari konfigurasi. Output aktual berada di `<out>/<mode>`, untuk `s3` tambahan di `www` di bawahnya. Proses build akan membersihkan direktori output mode saat ini.
- `setCacheDir(dir)` Menentukan direktori root cache, defaultnya `.cache/webc-site`.
- `setExt(ext)` Mengatur ekstensi rute halaman, defaultnya string kosong; mode `app` tidak pernah menambahkan ekstensi.
- `setImportmap(enable = true)` Mengontrol apakah pemetaan impor dalam konfigurasi digunakan, defaultnya diaktifkan.
- `setExtensionless(enable)` Mengontrol apakah akhiran sumber daya statis dihilangkan; jika dihilangkan, nilai dari konfigurasi digunakan; mode `s3` secara default menghilangkannya.
- `setTran(enable)` Mengontrol apakah callback penerjemahan dipanggil sebelum build; jika dihilangkan, nilai `tran` dari konfigurasi digunakan.
- `setWriteHistory(enable = true)` Mengontrol apakah riwayat halaman ditulis; jika dimatikan, hanya riwayat yang sudah ada yang dibaca.

### Sumber daya statis

- `setCdnOut(dir)` Mengatur direktori output sumber daya.
- `setCdnPrefix(prefix)` Mengatur awalan alamat sumber daya; garis miring di akhir akan ditambahkan.
- `setSuffix(suffix)` Menentukan akhiran seragam; `setJsSuffix`, `setCssSuffix`, `setJsonSuffix`, `setWoff2Suffix`, `setSvgSuffix`, `setPngSuffix`, dan `setBinSuffix` menimpa jenis sumber daya masing-masing secara terpisah.
- `setEmit(emit)` Menyesuaikan penulisan sumber daya. `emit(buf, kind, ext, hash)` menerima konten, nomor jenis, akhiran, dan hash konten, lalu mengembalikan kunci sumber daya. Jika dihilangkan, sumber daya ditulis ke direktori sumber daya; mode `s3` juga memanggil `upload(key, buf, mime)`.
- `setConcurrency(n = 16)` Mengatur jumlah penulisan sumber daya secara paralel.

### Pratinjau dan callback

- `setPreview(enable)` Meluncurkan layanan pratinjau lokal setelah build.
- `setHost(host)` dan `setPort(port)` Menentukan alamat dan port pratinjau; jika dihilangkan, nilai `preview.host` dan `preview.port` dari konfigurasi digunakan.
- `setTranslate(translate)` Mendaftarkan fungsi penerjemahan. Saat penerjemahan diaktifkan, `translate(conf)` dipanggil sebelum build.
- `setPublish(publish)` Mendaftarkan fungsi publikasi komponen. Dalam mode `page`, `publish(conf, cacheDir, version)` dipanggil.

## Hasil build

`await job.build()` Mengembalikan ringkasan build ini:

- `mode`: Mode build saat ini.
- `out_dir` dan `cdn_out_dir`: Path absolut direktori root situs dan direktori sumber daya statis.
- `comp_li`: Daftar nama komponen yang terlibat dalam build.
- `lang_li`: Daftar bahasa yang di-build.
- `route_li`: Daftar path output halaman, tanpa awalan bahasa.
- `lang_hash_li`: Daftar hash sumber daya `[i18n_hash, data_hash]` per bahasa.
- `pfx_li`：empat jenis awalan sumber daya `[asset, data, i18n, font]`.
- `font_math_key`：alamat font matematika yang digunakan oleh halaman yang memuat rumus; berupa string kosong jika tidak memuat rumus.
- `emit_cnt` dan `dedup_cnt`：jumlah sumber daya setelah ditulis dan dideduplikasi.
- `page_count`：jumlah halaman kanonis, tidak termasuk salinan bahasa dan halaman pengalihan.
- `any_math`：apakah ada halaman yang perlu memuat font matematika.
- `favicon_generated`：apakah ikon situs dibuat ulang pada proses ini.
- Saat pratinjau diaktifkan, `url` dan `server` dikembalikan sebagai tambahan; gunakan `server.stop()` untuk menutup layanan.

## Konfigurasi situs

Konfigurasi default berasal dari `site/site.nt`. Bidang dasar:

```nt
url: https://webc.site
name: WebC
author: WebC
from: zh
out: dist/site
ui_dir: ui
pug: pug
view: view
i18n: i18n
entry: entry
history: history.csv
public: public
publish: publish.js
tran: false
doc_comp:
  - Code
  - H1
  - Md
  - O

preview:
  host: 127.0.0.1
  port: 4173

not_found:
  view: http404

css:
  - https://cdn.jsdmirror.com/npm/18s@0.2.26/_.css

math:
  font: https://cdn.jsdmirror.com/npm/18s@0.2.26/m.css

md:
  href_base: https://atomgit.com/anydb/webc/blob/main/
  dir_base: https://atomgit.com/anydb/webc/tree/main/
  img_base: https://atomgit.com/anydb/webc/raw/main/
  ext_blank: true

favicon:
  src: logo.svg
  bg: #ffffff
  pad: 12
  name: WebC
  short_name: WebC
  theme: #db191f
```

- `url` adalah alamat root situs; `name` dan `author` digunakan untuk metadata halaman.
- `from`, `out`, `ui_dir`, dan `ext` menyediakan nilai default build yang dapat ditimpa oleh metode tugas.
- `pug`, `view`, `i18n`, `entry`, `history`, dan `public` adalah lokasi relatif terhadap direktori situs atau direktori root proyek.
- `doc_comp` menentukan komponen yang digunakan untuk dokumen Markdown, dengan default `Code`, `H1`, `Md`, dan `O`.
- `css` adalah daftar stylesheet global, yang diabaikan dalam mode `app`.
- `math.font` adalah lembar gaya font yang dimuat untuk halaman berisi rumus, sedangkan `md` mengontrol alamat dasar tautan dokumen, direktori, dan gambar serta perilaku tautan eksternal yang terbuka di jendela baru.
- `favicon` mengontrol file sumber ikon situs, warna latar, ruang kosong, nama, dan warna tema. Mode `app` tidak menghasilkan ikon.
- `preview.host` dan `preview.port` adalah nilai default untuk layanan pratinjau.
- `not_found.view` menentukan tampilan halaman 404. Jika dihilangkan, sistem akan memeriksa keberadaan `pug/404.pug`.

### Konfigurasi target dan penerbitan

Bagian `page`, `app`, dan `s3` masing-masing menimpa konfigurasi mode yang bersangkutan. Modul JS yang ditunjuk oleh `publish` secara default mengekspor objek `{ page, app, s3 }` yang digabungkan ke konfigurasi target terkait.

- `prefix` mengatur awalan alamat sumber daya statis. `page` secara default menggunakan `/a/`, sedangkan `s3` harus diatur ke alamat yang berasal dari sumber berbeda dengan situs.
- `cdn_out` mengatur direktori keluaran sumber daya statis, `suffix` mengatur akhiran sumber daya, dan `ext` mengatur ekstensi rute halaman.
- `extensionless` mengontrol apakah akhiran sumber daya dihilangkan.
- `importmap` mengatur pemetaan dependensi eksternal. Baik nama maupun alamat harus diakhiri `/`, atau keduanya tidak boleh diakhiri `/`. Mode `app` harus mengemas semua dependensi terlebih dahulu dan tidak boleh mempertahankan pemetaan impor.
- `s3.upload` menerima kunci sumber daya, konten, dan tipe MIME untuk mengunggah sumber daya statis. Jika dihilangkan, sumber daya hanya ditulis ke direktori lokal.

### Navigasi dan rute

`nav` mendefinisikan item navigasi, yang masing-masing berisi `key`, `href`, dan `match` opsional. `key` merujuk pada kunci terjemahan, `href` adalah jalur keluaran halaman tujuan, dan `match` digunakan untuk menentukan apakah item saat ini disorot.

`route` mendefinisikan sumber dan keluaran halaman. Setiap item memiliki bidang sebagai berikut:

- `src`: templat file sumber yang mendukung `{lang}`, `{name}`, dan `{path}`. Jika dihilangkan, halaman dianggap hanya memiliki keluaran.
- `out`: templat jalur keluaran yang dapat menggunakan placeholder yang sama dengan `src`.
- `view`: nama tampilan yang akan dirender, dengan default `doc`.
- `ignore`: daftar nama file atau jalur relatif yang diabaikan.
- `rss`: jika diatur ke `true`, RSS default akan ditambahkan. Anda juga dapat menentukan nama saluran.
- `back`: tujuan kembali, yang mencakup `out`, kunci terjemahan `label`, dan `mode` (`all` atau `mob`).
- `href_base`, `dir_base`, dan `img_base`: menimpa alamat dasar tautan dokumen, direktori, dan gambar.
- `ext_blank`: menimpa pengaturan apakah tautan eksternal harus terbuka di jendela baru.

Halaman Markdown yang memiliki `publish: false` di Frontmatter akan dilewati. Halaman diurutkan secara stabil berdasarkan jalur keluaran, dan hanya sumber pertama yang cocok untuk keluaran yang sama yang dipertahankan.

## File publik

Direktori `public/` di akar proyek sesuai dengan jalur root situs. Saat pengembangan, file disediakan langsung oleh Rsbuild. Saat membangun `page` dan `s3`, file tersebut disalin ke direktori root situs. Mode `app` luring tidak menyertakan file-file ini.

- Ikon situs secara default mengambil `site/logo.svg`. Anda dapat menggunakan `favicon.src` untuk menentukan jalur relatif terhadap file konfigurasi situs. Saat membangun, file sumber disalin apa adanya ke `public/favicon.svg`, dan `favicon.ico`, PNG, serta manifest aplikasi juga dibuat. Browser membaca ikon tab dari `/favicon.ico`.
- Server pengembangan memantau file sumber ikon. Setelah disimpan, ikon akan dibuat ulang secara otomatis dan halaman akan diberitahu untuk dimuat ulang. Jika SVG sementara tidak dapat diurai, ikon versi sebelumnya akan dipertahankan dan pembaruan dilanjutkan setelah masalah diperbaiki.
- Manifest aplikasi menyediakan ikon transparan dan ikon yang dapat dipotong untuk ukuran 192 dan 512 piksel. Ikon yang dapat dipotong dan ikon sentuh Apple menggunakan `favicon.bg` sebagai warna latar. `favicon.pad` menunjukkan ruang kosong di satu sisi kanvas berukuran 64 unit, dengan default 12. Ikon yang dapat dipotong harus menyisakan setidaknya 14 agar keempat sudut pola persegi tetap berada dalam [zona aman lingkaran](https://www.w3.org/TR/appmanifest/#icon-masks).
- Kirim file sumber ikon, konfigurasi situs, dan file publik yang dikelola secara manual. Ikon dan manifest aplikasi yang dibuat otomatis di bawah `public/` tidak perlu dikirim. Nama filenya tercantum dalam `.gitignore` di akar proyek.
- Saat pertama kali dijalankan, `robots.txt` yang hilang akan dibuat, tetapi setelah itu perubahan manual akan dipertahankan. Jika domain berubah, perbarui alamat peta situs di dalamnya secara sinkron.
- File verifikasi domain dapat diletakkan di `public/`. Peta situs dan RSS dibuat berdasarkan rute, sehingga tidak perlu dikelola secara manual.

## Ekspor pendukung

Saat mengimpor berdasarkan jalur, antarmuka pendukung pembangunan berikut juga akan tersedia:

- `confLoad(options)` dari `@webc.site/site/conf.js`: parameternya mencakup `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `out`, `ext`, `cdn_out`, `cdn_prefix`, `suffix`, `mode`, `extensionless`, dan `importmap`. Fungsi ini mengembalikan konfigurasi situs yang telah dinormalisasi.
- Modul `@webc.site/site/dev.js` secara default mengekspor fungsi untuk memulai server pengembangan. Parameternya mencakup `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `ext`, `cache_dir`, `port`, dan `host`.
- `routeScan(conf)` dari `@webc.site/site/route.js`: mengembalikan `{ comp_li, lang_li, page_li }`.
- `publicCopy({ public_dir, out_dir, worker_file })` dari `@webc.site/site/public.js` menyalin file publik dan membangun Service Worker. `faviconWatch(conf, cache_dir, reload)` memantau file sumber ikon.
- `historyRead(csv_path)` dari `@webc.site/site/history.js` membaca riwayat halaman. `historySync(csv_path, item_li, cwd, now_iso?)` menggabungkan dan menulis riwayat.
- [Alat baris perintah](https://www.npmjs.com/package/@webc.site/cli) telah dikonfigurasi untuk pemanggilan balik terjemahan dan penerbitan komponen.
