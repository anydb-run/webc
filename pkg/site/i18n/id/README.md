# Antarmuka Pembangun Situs

Bangun dokumen Markdown dan demo komponen menjadi situs statis multibahasa atau aplikasi luring. Situs daring menyediakan halaman yang dirender sebelumnya, komponen interaktif yang dimuat sesuai kebutuhan, indeks dokumen yang dapat dibaca model, dan peta situs terkompresi.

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
- `setUiDir(dir)` menentukan direktori komponen, defaultnya `ui`.
- `setFromLang(lang)` menentukan bahasa sumber; jika dilewati, menggunakan `from` atau `zh` dari konfigurasi.
- `setMode(mode)` memilih `page`, `app`, atau `s3`, default `page`.
- `setOut(dir)` mengatur direktori root output untuk `page` dan `app`. Saat build, output ditulis ke direktori sementara di level yang sama; `<out>/<mode>` baru diganti setelah halaman, sumber daya, dan paket komponen semuanya selesai. Direktori sumber daya independen ikut dipindahkan bersama; jika perpindahan gagal, proses akan di-rollback. Mode S3 tidak akan membuat atau membersihkan direktori output.
- `setCacheDir(dir)` Menentukan direktori root cache, defaultnya `.cache/webc-site`.
- `setImportmap(enable = true)` Mengontrol apakah pemetaan impor dalam konfigurasi digunakan, defaultnya diaktifkan.
- `setExtensionless(enable)` Mengontrol apakah akhiran sumber daya statis dihilangkan; jika dihilangkan, nilai dari konfigurasi digunakan; mode `s3` secara default menghilangkannya.
- `setTran(enable)` Mengontrol apakah callback penerjemahan dipanggil sebelum proses build. Mode S3 secara default melewati penerjemahan, sedangkan mode lain membaca `tran` dari konfigurasi.
- `setWriteHistory(enable = true)` Mengontrol apakah riwayat halaman akan ditulis. Mode S3 selalu hanya membaca riwayat.

### Sumber daya statis

- `setCdnOut(dir)` Mengatur direktori output sumber daya untuk build lokal.
- `setCdnPrefix(prefix)` Mengatur awalan alamat sumber daya; garis miring di akhir akan ditambahkan.
- `setSuffix(suffix)` Menentukan akhiran seragam; `setJsSuffix`, `setCssSuffix`, `setJsonSuffix`, `setWoff2Suffix`, `setSvgSuffix`, `setPngSuffix`, dan `setBinSuffix` menimpa jenis sumber daya masing-masing secara terpisah.
- `setEmit(emit)` Menyesuaikan penulisan sumber daya statis. Callback menerima `(buf, kind, ext, hash)` dan mengembalikan kunci sumber daya. Kunci Markdown harus mempertahankan akhiran `.md`.
- `setS3Hooks(false)` membuat penerbit eksternal mengambil alih dua kelompok objek, melewati callback penerbitan dalam konfigurasi.
- `setConcurrency(n = 16)` membatasi tingkat konkurensi callback penulisan sumber daya kustom. Penulisan memori dan disk bawaan dieksekusi langsung.

### Pratinjau dan callback

- `setPreview(enable)` Meluncurkan layanan pratinjau lokal setelah build.
- `setHost(host)` dan `setPort(port)` Menentukan alamat dan port pratinjau; jika dihilangkan, nilai `preview.host` dan `preview.port` dari konfigurasi digunakan.
- `setTranslate(translate)` Mendaftarkan fungsi penerjemahan. Saat penerjemahan diaktifkan, `translate(conf)` dipanggil sebelum build.
- `setPublish(publish)` mendaftarkan fungsi publikasi komponen. Hanya jika `page` mengaktifkan tampilan komponen dan memiliki komponen resmi, maka `publish(conf, comp_li, version, dict_map)` dipanggil. Silakan tuliskan ke `conf.out_dir` pada tugas ini. `dict_map` menyediakan kamus yang telah diurai berdasarkan direktori komponen.

## Publikasi eksternal

Impor `release` dari `@webc.site/site`. Gunakan `const [url, compile] = release(cwd)` untuk membaca alamat situs, lalu setelah mencocokkan domain sumber daya, panggil `await compile(cdn_prefix, progress)`. `progress` opsional menerima nama dan jumlah tahap.

Kedua langkah tersebut menggunakan hasil pembacaan `site.nt` yang sama. Pembangun mengembalikan `[assets, pages, lang_li]`, dan pihak pemanggil bertanggung jawab untuk mengunggahnya, dengan melewati callback rilis situs.

## Hasil build

Perutean, demonstrasi, dan kamus berbagi cakupan rilis yang sama. Situs tampilan dipindai dari komponen resmi dan titik masuk situs, sedangkan situs bisnis hanya mengumpulkan komponen melalui referensi situs. Referensi draf, baik langsung maupun tidak langsung, akan melaporkan rantai dependensi. Perenderan sisi server dan distribusi komponen menggunakan kumpulan kamus yang sama. Build produksi langsung menyediakan kode sumber titik masuk ke pembungkus, lalu membaca skrip dan gaya dari grafik dependensi titik masuk. Hanya layanan pengembangan dan `webc gen` yang menulis ke `site/.gen`.

`page` dan `s3` berbagi alur kerja yang sama untuk menghasilkan ikon, file statis, dan skrip thread layanan. File statis diperiksa bersama dengan gaya yang ada di konfigurasi; soft link yang mengarah ke sumber daya draf akan menghentikan build. Build disk langsung menyalin file statis biasa, sedangkan ikon yang dihasilkan hanya ditulis ke direktori output. Paket komponen `page` langsung menggunakan daftar unduhan dan file yang ada di memori. Situs bisnis biasa tidak akan menghasilkan direktori komponen atau titik masuk demonstrasi. `app` menyerialisasi data halaman per bahasa, lalu setelah proses pengemasan selesai, menulis data tersebut sebagai parameter ke skrip luring, sehingga pembungkus tidak perlu mengurai data seluruh halaman situs.

`await job.build()` Mengembalikan ringkasan build ini:

- `mode`: Mode build saat ini.
- `page` dan `app` mengembalikan `out_dir` dan `cdn_out_dir`.
- Mode S3 mengembalikan `s3: [assets, pages]`. Keduanya masing-masing merujuk pada domain sumber daya terpisah dan situs utama, lalu disimpan berdasarkan kunci objek sebagai `[Buffer, tipe MIME, ringkasan lengkap?]`. Penulis sumber daya bawaan menyediakan ringkasan lengkap agar dapat digunakan kembali oleh perilis; ringkasan untuk hasil halaman dan penulis kustom dihitung oleh perilis. Kunci halaman utama adalah `index.html`, sedangkan kunci halaman utama bahasa dan dokumen berbentuk `zh`, `zh/doc/dev`, dengan tipe `text/html; charset=utf-8`.
- `comp_li`: Daftar nama komponen yang terlibat dalam build.
- `lang_li`: Daftar bahasa situs ini yang disusun sesuai urutan menu bahasa.
- `route_li`: Daftar path output halaman, tanpa awalan bahasa.
- `lang_hash_li`: Daftar hash sumber daya `[i18n_hash, data_hash]` per bahasa.
- `cdn_prefix` adalah awalan alamat sumber daya yang digunakan bersama oleh skrip, data, kamus, dan font.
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

lang:
  default: en
  order:
    - en
    - zh
out: dist/site
tran: false
li:
  github: https://github.com/anydb-run/webc
  atomgit: https://atomgit.com/anydb/webc

doc_comp:
  - Code
  - H1
  - Md
  - O

preview:
  host: 127.0.0.1
  port: 4173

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
  bg: #ffffff
  pad: 12
  name: WebC
  short_name: WebC
  theme: #db191f
```

- `url` adalah alamat root situs; `name` dan `author` digunakan untuk metadata halaman.
- `from` menentukan bahasa sumber. Pembangun mendeteksi halaman dari direktori bahasa tersebut, membaca status terbitan, dan mencatat waktu modifikasi teks asli.
- `lang.default` menentukan bahasa yang digunakan saat pengujung tidak memiliki bahasa yang cocok; defaultnya `en`, dan harus tercantum dalam daftar bahasa situs. Saat mengakses halaman tanpa prefiks bahasa, sistem pertama mencocokkan pilihan yang tersimpan, lalu mencocokkan bahasa peramban, dan terakhir menggunakan `lang.default`.
- `lang.order` menentukan bahasa yang ditampilkan di atas sesuai urutan dalam daftar. Contoh di atas menempatkan bahasa Inggris dan Mandarin Sederhana di urutan pertama; satu bahasa hanya boleh ditentukan sekali, dan bahasa yang belum diaktifkan akan dilewati.
- Bahasa lainnya disusun sesuai urutan bawaan, sedangkan bahasa kustom diurutkan berdasarkan kode dan ditempatkan di akhir. Jika `lang.order` diabaikan, semua bahasa mengikuti urutan bawaan. Pembangun langsung menghasilkan `LANG_LI` yang sudah diurutkan; pengurutan tidak mengubah `lang.default`.
- `out` menentukan direktori akar keluaran.
- `li` Konfigurasi tautan eksternal di bilah atas sesuai urutan penulisan. Nama kunci dimulai dengan huruf kecil, dapat berisi huruf kecil, angka, tanda hubung, dan garis bawah, yang sesuai dengan nama kelas ikon [LinkMenu](https://webc.site/zh/ui/LinkMenu). Nilainya adalah alamat HTTP atau HTTPS lengkap. Jika dikosongkan, entri akan disembunyikan; jika hanya ada satu entri, tautan akan langsung dibuka.
- Templat, kamus, titik masuk, dan riwayat masing-masing berada di `pug/`, `i18n/`, `entry/`, `history.csv` di bawah direktori situs.
- `doc_comp` menentukan komponen yang digunakan untuk dokumen Markdown, dengan default `Code`, `H1`, `Md`, dan `O`.
- `css` adalah daftar stylesheet global, yang diabaikan dalam mode `app`.
- `math.font` adalah lembar gaya font yang dimuat untuk halaman berisi rumus, sedangkan `md` mengontrol alamat dasar tautan dokumen, direktori, dan gambar serta perilaku tautan eksternal yang terbuka di jendela baru.
- `favicon` mengontrol file sumber ikon situs, warna latar, ruang kosong, nama, dan warna tema. Mode `app` tidak menghasilkan ikon.
- `preview.host` dan `preview.port` adalah nilai default untuk layanan pratinjau.
- Sekarang secara default, halaman 404 dirender menggunakan `pug/404.pug` dan `view/http404.js` bawaan. Anda dapat menulis ulang melalui `site/pug/404.pug` atau `site/view/http404.js` di lokal, atau menonaktifkannya dengan menetapkan `not_found: false` di `site.nt`.

### Konfigurasi target dan penerbitan

Segmen `page`, `app`, `s3` masing-masing menimpa konfigurasi untuk mode yang sesuai; file `publish.js` di direktori situs mengekspor secara default objek `{ page, app, s3 }`, yang digabungkan ke konfigurasi target yang berkorespondensi.

- `prefix` mengatur awalan alamat sumber daya statis. `page` secara default menggunakan `/a/`, sedangkan `s3` harus diatur ke alamat yang berasal dari sumber berbeda dengan situs.
- `cdn_out` mengatur direktori sumber daya lokal, hanya digunakan untuk output lokal. `suffix` mengatur akhiran sumber daya. Markdown selalu mempertahankan `.md`.
- `extensionless` mengontrol apakah akhiran sumber daya dihilangkan.
- `importmap` mengatur pemetaan dependensi eksternal. Baik nama maupun alamat harus diakhiri `/`, atau keduanya tidak boleh diakhiri `/`. Mode `app` harus mengemas semua dependensi terlebih dahulu dan tidak boleh mempertahankan pemetaan impor.
- Di `publish.js`, konfigurasi `s3.publish(assets, pages)`. Builder mengumpulkan manifest lengkap di memori dan menunggu callback penerbitan selesai. Kedua kelompok objek menggunakan path sebagai kunci dan `[Buffer, MIME type]` sebagai nilai. Jika callback tidak dikonfigurasi, hanya proses build yang dilakukan.
- S3 menghasilkan dan mengompres HTML per bahasa. Tautan multibahasa ditulis ke sitemap.
- Grafik tampilan awal dipelihara di [wait.svg](../../src/svg/wait.svg). Saat build, hanya satu salinan SVG yang diinline; `.W:before` dan `.W:after` berbagi alamat `data:` yang sama sehingga tidak perlu permintaan gambar tambahan. Dua lapis cincin berputar dengan kecepatan berbeda, memberikan kesan mengalir di tepi dalam. Memodifikasi grafik ini akan mengubah semua HTML yang menggunakannya.
- Titik masuk tetap `/B.js` pertama mendaftarkan import map, lalu memuat gaya dan skrip modul secara paralel. Setelah semua permintaan selesai, kelas `W` pada `body` dihapus. Ketika pengaturan sistem menetapkan pengurangan efek gerak, grafik akan tetap diam; jika skrip dinonaktifkan, konten statis langsung ditampilkan.
- Saat publikasi, atur `Content-Type` berdasarkan tipe objek. Unggah aset ber-hash terlebih dahulu. Saat integrasi pertama kali, tulis `B.js` lebih dulu, lalu lanjutkan dengan halaman biasa dan halaman beranda. Untuk publikasi berikutnya, ganti `B.js` setelah halaman beranda. Atur `Cache-Control: no-store` untuk `/B.js`, dan pastikan CDN serta service worker melewati cache.
- `webc site s3 --preview` menyajikan halaman dan sumber daya statis langsung dari memori, melewati callback penerbitan. Selain path root, alamat berakhiran slash di-redirect 301 ke alamat tanpa slash akhir, dengan parameter kueri dipertahankan.

### Navigasi dan rute

Navigasi internal menentukan sidebar yang diperlukan berdasarkan rute, lalu konten utama dan sidebar dibaca secara paralel. Sidebar dan pencarian dengan alamat yang sama berbagi permintaan yang sedang berjalan, dan permintaan tersebut baru dihentikan setelah pembaca terakhir selesai. Aplikasi luring langsung membaca data yang tertanam.

`nav` dan `route` sama-sama menggunakan jalur output `out` sebagai kunci; entri dalam `nav` muncul di bilah atas sesuai urutan penulisan, dengan penyorotan yang mencocokkan awalan statis dari `out` (misalnya, `doc/{path}` mencocokkan `doc` dan `doc/*`). Entri `nav` yang berisi placeholder harus secara eksplisit menentukan `href` (misalnya, `href: doc`).

Bidang yang didukung untuk setiap entri adalah sebagai berikut:

- `i18n`: Hanya digunakan oleh `nav`, merepresentasikan kunci terjemahan; secara default menggunakan `out`.
- `href`: Hanya digunakan oleh `nav`, merupakan jalur output tujuan tautan navigasi; secara default menggunakan `out`.
- `src`: Templat file sumber, mendukung `{lang}`, `{name}`, dan `{path}`. Jika dihilangkan, dianggap sebagai halaman virtual yang hanya memiliki output.
- `view`: nama tampilan yang akan dirender, dengan default `doc`.
- `ignore`: daftar nama file atau jalur relatif yang diabaikan.
- `rss`: jika diatur ke `true`, RSS default akan ditambahkan. Anda juga dapat menentukan nama saluran.
- `back`: Target kembali, mencakup `out`, kunci terjemahan `i18n`, dan `mode` (`all` atau `mob`).
- `href_base`, `dir_base`, dan `img_base`: menimpa alamat dasar tautan dokumen, direktori, dan gambar.
- `ext_blank`: menimpa pengaturan apakah tautan eksternal harus terbuka di jendela baru.

Perutean dokumen secara seragam menggunakan `doc/{path}` dan `href: doc`:

- `README.md` akan digabungkan ke dalam perutean direktori (`README.md` di direktori root menghasilkan output `doc`, sedangkan `<dir>/README.md` menghasilkan output `doc/<dir>`).
- Sekali situs mendefinisikan perutean `doc/*` yang mengandung `{lang}`, urutan sidebar yang tidak kosong harus dideklarasikan di `<doc_root>/index.nt` (mendukung daftar datar atau pemetaan bersarang; entri boleh tanpa akhiran `.md`). Jika tidak ada atau kosong, proses build akan langsung dihentikan.
- Jika `README` dihilangkan dari `index.nt`, halaman utama dokumen `doc` tetap ditempatkan di urutan paling depan; halaman yang tidak terdaftar akan ditambahkan di akhir berdasarkan urutan alfabetis jalur.
- Jika `name.md` di dalam subdirektori, setelah frontmatter dihapus, hanya berisi satu judul tingkat pertama (`# Judul`), maka file tersebut akan berfungsi sebagai label grup untuk direktori tersebut dan tidak akan menghasilkan halaman terpisah; jika terjemahan tidak tersedia, akan kembali menggunakan judul dari bahasa sumber. `name.md` yang berisi konten tetap akan diproses sebagai halaman biasa.

Halaman diurutkan secara stabil berdasarkan jalur output; untuk output yang sama, hanya sumber match pertama yang dipertahankan.

- Saat publikasi, `publish: false` di header teks sumber akan mengecualikan rute, komponen, kamus, dan indeks multibahasa terkait. Jika komponen publik atau demonya secara langsung maupun tidak langsung mengacu pada draf, build akan menampilkan rantai dependensi dan berhenti.
- Jika terjemahan halaman yang sudah dipublikasikan hilang, kosong, atau secara terpisah ditandai sebagai draf, build akan mengumpulkan error dan mempertahankan direktori publikasi sebelumnya. Kamus yang kekurangan entri juga akan menghalangi publikasi.
- Mode pengembangan (`webc dev`): halaman dan komponen yang ditandai `publish: false` tetap menampilkan ringkasan, isi, dan demo, serta diberi label «Tidak Dipublikasikan» pada kartu dan judul, tetapi tidak masuk ke `llms.txt`, `sitemap.xml`, dan RSS. Terjemahan yang hilang tidak memengaruhi penelusuran bahasa yang sudah tersedia; mengakses jalur bahasa dokumen atau blog yang belum diterjemahkan akan mengembalikan 404.

## Indeks Multibahasa

Di `site.nt`, atur `url` ke alamat lengkap situs resmi, misalnya `https://webc.site`. Baik `page` maupun `s3` memublikasikan indeks bahasa dan peta situs di situs utama. Server pengembangan menggunakan jalur `page`. Aplikasi luring hanya menghasilkan `index.html` dan `app.js`.

- `/llms.txt` mencantumkan entri indeks per bahasa, dengan bahasa akses default di urutan pertama.
- `/zh/llms.txt` dikelompokkan berdasarkan dokumen, blog, dan komponen, mencantumkan judul, ringkasan, dan alamat Markdown. Untuk bahasa lain, ganti `zh` dengan kode bahasa yang sesuai.
- `/sitemap.xml` adalah indeks utama yang dikirim ke mesin pencari. Setiap bahasa dimulai dari file seperti `/zh/sitemap.xml.gz`; jika melebihi 50.000 URL atau 50 MiB setelah dekompresi, dilanjutkan dengan menghasilkan fragmen seperti `sitemap-2.xml.gz`. Saat penerapan, sediakan file gzip apa adanya untuk menghindari kompresi ulang.
- Setiap catatan sitemap hanya mencantumkan alamat halaman web kanonik, daftar terjemahan yang tersedia, dan `x-default` yang mengarah ke `lang.default`. Jika sumber memiliki riwayat perubahan, tuliskan `lastmod`. Terjemahan tidak memiliki catatan perubahan terpisah, sehingga bidang ini diabaikan.

### Konten utama Markdown

Hanya halaman yang memiliki berkas sumber yang akan mengekspor konten utama. Proses build akan menghapus metadata di bagian atas, serta menggunakan kembali alamat dasar `md` untuk berkas repositori dan gambar.

- `page` secara langsung menyediakan berkas seperti `/zh/index.md` dan `/zh/doc/dev.md`. Konten utama dapat saling menautkan melalui jalur-jalur ini.
- Mode S3 menempatkan konten dalam kumpulan sumber daya, dengan nama kunci `<hash>.md` dan jenis `text/markdown; charset=utf-8`. Builder terlebih dahulu menetapkan alamat konten, lalu menghasilkan halaman dan indeks yang mengacu ke alamat tersebut.
- Dalam mode `s3`, tautan antar dokumen dalam konten utama mengarah ke halaman web bahasa yang bersangkutan, sehingga nama berkas kedua dokumen tidak saling bergantung. Halaman web menyediakan alamat Markdown untuk versi saat ini.

Layar awal dan navigasi berikutnya berbagi tugas pemuatan modul berdasarkan nomor tampilan. Saat beralih antar artikel, kode tampilan yang telah dimuat digunakan ulang, sedangkan konten halaman dan status mounting tetap dikelola oleh halaman saat ini. Jika pemuatan gagal, navigasi berikutnya akan meminta modul tersebut ulang.

Halaman web merujuk ke indeks bahasa melalui `rel="describedby"` dan ke konten utama melalui `rel="alternate" type="text/markdown"`. Saat beralih halaman atau bahasa, alamat standar, tautan silang antar bahasa, ringkasan berbagi, dan data terstruktur diperbarui secara sinkron. Halaman 404 ditandai sebagai `noindex`.

Format mengacu pada [proposal llms.txt](https://llmstxt.org/), [protokol peta situs](https://www.sitemaps.org/protocol.html), dan [panduan halaman web multibahasa Google](https://developers.google.com/search/docs/specialty/international/localized-versions).

## File publik

`public/` di root proyek sesuai dengan jalur root situs web. Saat pengembangan, Rsbuild menyediakan file-file tersebut, `page` menyalinnya ke direktori output, dan mode S3 membacanya ke dalam kumpulan objek situs utama. Aplikasi offline tidak menyertakan file-file ini.

- Ikon situs membaca `logo.svg` dari direktori situs. Build lokal menyalin file sumber sebagai `public/favicon.svg`. Mode S3 membuat objek dengan nama yang sama di dalam memori. Kedua mode menghasilkan `favicon.ico`, PNG, dan manifest aplikasi. Browser membaca ikon tab dari `/favicon.ico`.
- Saat memindai rute, server pengembangan hanya membaca teks sumber. Terjemahan untuk bahasa yang sesuai baru dibaca saat halaman, direktori, atau indeks diakses. Baik terjemahan maupun hasil terjemahan yang hilang disimpan dalam cache hingga pemindaian berikutnya. Sebelum dirilis, terjemahan semua halaman tetap akan diperiksa.
- Server pengembangan menggabungkan penyimpanan yang terjadi dalam rentang waktu singkat pada direktori situs, komponen, dan ekstensi menjadi satu pindaian. Pindaian dieksekusi secara berurutan; setelah berhasil, rute dialihkan. Jika konfigurasi salah, halaman yang ada tetap dipertahankan—setelah diperbaiki dan disimpan kembali, pindai dapat diulang.
- Server pengembangan memantau file sumber ikon. Setelah disimpan, ikon akan dibuat ulang secara otomatis dan halaman akan diberitahu untuk dimuat ulang. Jika SVG sementara tidak dapat diurai, ikon versi sebelumnya akan dipertahankan dan pembaruan dilanjutkan setelah masalah diperbaiki.
- Manifest aplikasi menyediakan ikon transparan dan ikon yang dapat dipotong untuk ukuran 192 dan 512 piksel. Ikon yang dapat dipotong dan ikon sentuh Apple menggunakan `favicon.bg` sebagai warna latar. `favicon.pad` menunjukkan ruang kosong di satu sisi kanvas berukuran 64 unit, dengan default 12. Ikon yang dapat dipotong harus menyisakan setidaknya 14 agar keempat sudut pola persegi tetap berada dalam [zona aman lingkaran](https://www.w3.org/TR/appmanifest/#icon-masks).
- Kirim file sumber ikon, konfigurasi situs, dan file publik yang dikelola secara manual. Ikon dan manifest aplikasi yang dibuat otomatis di bawah `public/` tidak perlu dikirim. Nama filenya tercantum dalam `.gitignore` di akar proyek.
- Saat pertama kali dijalankan, `robots.txt` yang hilang akan dibuat, tetapi setelah itu perubahan manual akan dipertahankan. Jika domain berubah, perbarui alamat peta situs di dalamnya secara sinkron.
- File verifikasi domain dapat diletakkan di `public/`. Peta situs dan RSS dibuat berdasarkan rute, sehingga tidak perlu dikelola secara manual.

## Ekspor pendukung

Saat mengimpor berdasarkan jalur, antarmuka pendukung pembangunan berikut juga akan tersedia:

- `confLoad(options)` di `@webc.site/site/conf.js`: parameternya mencakup `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `out`, `cdn_out`, `cdn_prefix`, `suffix`, `mode`, `extensionless`, `importmap`, dan mengembalikan konfigurasi situs yang telah dinormalisasi.
- `@webc.site/site/dev.js` secara default mengekspor fungsi untuk memulai server pengembangan, dengan parameter `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `cache_dir`, `port`, `host`.
- `routeScan(conf)` di `@webc.site/site/route.js`: mengembalikan `{ use_ui, dict_dir_li, lang_li, comp_li, page_li, doc_groups, doc_order }`. Halaman yang memiliki file sumber membaca konten utamanya melalui `page.source.text(lang)`. Bagian yang sebelumnya memanggil `text.get(lang)` diubah untuk memanggil fungsi ini, dan saat memeriksa keberadaan terjemahan, perbandingan dilakukan dengan `undefined`.
- [Alat baris perintah](https://www.npmjs.com/package/@webc.site/cli) telah dikonfigurasi untuk pemanggilan balik terjemahan dan penerbitan komponen.
