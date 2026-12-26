# Antara muka pembinaan tapak

Bina dokumen Markdown dan demonstrasi komponen menjadi tapak statik berbilang bahasa atau aplikasi luar talian. Tapak dalam talian menyediakan halaman yang dipra-paparkan, komponen interaktif yang dimuatkan mengikut keperluan, indeks dokumen yang boleh dibaca oleh model, dan peta tapak yang dimampatkan.

Import `init` daripada `@webc.site/site` dan hantar direktori akar projek. Setiap `init(cwd)` mencipta tugasan berasingan. Selepas memanggil `setXxx` mengikut keperluan, laksanakan `await job.build()`. Secara lalai, ia membaca `site/site.nt` dan mod pembinaan ialah `page`. Semua kaedah tetapan mengembalikan tugasan semasa, membolehkan panggilan berantai.

## Penggunaan

Demo daripada [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/site/examples/basic.js):

```js
import { init } from '@webc.site/site'

// Bina output halaman statik, tanpa melaksanakan terjemahan dan penulisan sejarah
const job = init(process.cwd())
    .setMode('page')
    .setOut('dist/site')
    .setTran(false)
    .setWriteHistory(false),
  { out_dir, page_count } = await job.build()

console.log(out_dir, page_count)
```

## Kaedah tugasan

### Input dan mod pembinaan

- `init(cwd = process.cwd())` mencipta tugasan pembinaan berasingan.
- `setConf(path)` menentukan fail konfigurasi tapak; jika ditinggalkan, ia membaca `site/site.nt`.
- `setSiteDir(dir)` menentukan direktori tapak, lalai ialah `site`.
- `setUiDir(dir)` menentukan direktori komponen, dengan lalai `ui`.
- `setFromLang(lang)` menentukan bahasa sumber; jika ditinggalkan, ia menggunakan `from` atau `zh` dalam konfigurasi.
- `setMode(mode)` memilih `page`, `app` atau `s3`, lalai ialah `page`.
- `setOut(dir)` menetapkan direktori akar output bagi `page` dan `app`. Direktori `<out>/<mode>` yang sepadan akan dibersihkan sebelum pembinaan. Mod S3 tidak akan mencipta atau membersihkan direktori output.
- `setCacheDir(dir)` menentukan direktori akar cache, lalai ialah `.cache/webc-site`.
- `setImportmap(enable = true)` mengawal sama ada pemetaan import dalam konfigurasi digunakan, lalai diaktifkan.
- `setExtensionless(enable)` mengawal sama ada akhiran sumber statik ditinggalkan; jika ditinggalkan, ia menggunakan nilai dalam konfigurasi, dan `s3` secara lalai meninggalkannya.
- `setTran(enable)` mengawal sama ada panggilan balik terjemahan dipanggil sebelum pembinaan. Mod S3 secara lalai melangkau terjemahan, manakala mod lain membaca `tran` daripada konfigurasi.
- `setWriteHistory(enable = true)` mengawal sama ada sejarah halaman ditulis. Mod S3 sentiasa hanya membaca sejarah.

### Sumber statik

- `setCdnOut(dir)` menetapkan direktori output sumber bagi pembinaan tempatan.
- `setCdnPrefix(prefix)` menetapkan awalan alamat sumber, dan akan melengkapkan palang di hujungnya.
- `setSuffix(suffix)` menentukan akhiran seragam; `setJsSuffix`, `setCssSuffix`, `setJsonSuffix`, `setWoff2Suffix`, `setSvgSuffix`, `setPngSuffix` dan `setBinSuffix` masing-masing mengatasi jenis sumber yang sepadan.
- `setEmit(emit)` mempersonalisasikan penulisan sumber statik. Panggilan balik menerima `(buf, kind, ext, hash)` dan mengembalikan kunci sumber. Kunci Markdown mesti mengekalkan akhiran `.md`.
- `setS3Hooks(false)` membolehkan penerbit luaran mengambil alih kedua-dua set objek dan melangkau panggilan balik penerbitan dalam konfigurasi.
- `setConcurrency(n = 16)` mengehadkan bilangan serentak untuk panggilan balik penulisan sumber tersuai. Penulisan memori dan cakera terbina dalam dilaksanakan secara terus.

### Pratonton dan panggilan balik

- `setPreview(enable)` memulakan perkhidmatan pratonton tempatan selepas pembinaan.
- `setHost(host)` dan `setPort(port)` menentukan alamat dan port pendengaran pratonton; jika ditinggalkan, ia menggunakan `preview.host` dan `preview.port` dalam konfigurasi.
- `setTranslate(translate)` mendaftar fungsi terjemahan. Apabila terjemahan diaktifkan, `translate(conf)` dipanggil sebelum pembinaan.
- `setPublish(publish)` mendaftar fungsi penerbitan komponen. Dalam mod `page`, `publish(conf, cacheDir, version)` dipanggil.

## Hasil pembinaan

`await job.build()` mengembalikan ringkasan pembinaan kali ini:

- `mode`: mod pembinaan semasa.
- `page` dan `app` mengembalikan `out_dir` dan `cdn_out_dir`.
- Mod S3 mengembalikan `s3: [assets, pages]`. Kedua-duanya ialah `Map<kunci objek, [Buffer, jenis MIME]>`, masing-masing sepadan dengan domain sumber bebas dan tapak utama. Kunci halaman utama ialah `index.html`, manakala kunci halaman utama bahasa dan dokumen berbentuk seperti `zh` dan `zh/doc/dev`, dengan jenis `text/html; charset=utf-8`.
- `comp_li`: senarai nama komponen yang terlibat dalam pembinaan.
- `lang_li`：Senarai bahasa laman web ini yang disusun mengikut urutan menu bahasa.
- `route_li`: senarai laluan output halaman, tanpa awalan bahasa.
- `lang_hash_li`: senarai hash sumber bagi setiap bahasa dalam bentuk `[i18n_hash, data_hash]`.
- `pfx_li`: empat jenis awalan sumber: `[asset, data, i18n, font]`.
- `font_math_key`: alamat fon matematik yang digunakan untuk halaman yang mengandungi formula; rentetan kosong jika tiada formula.
- `emit_cnt` dan `dedup_cnt`: bilangan sumber yang ditulis dan selepas penyahduplikatan.
- `page_count`: bilangan halaman standard, tidak termasuk salinan bahasa dan halaman lencongan.
- `any_math`: sama ada terdapat halaman yang memerlukan pemuatan fon matematik.
- `favicon_generated`: sama ada ikon tapak dijana semula kali ini.
- Apabila pratonton diaktifkan, `url` dan `server` turut dikembalikan; gunakan `server.stop()` untuk menghentikan perkhidmatan.

## Konfigurasi tapak

Konfigurasi lalai datang daripada `site/site.nt`. Medan asas:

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

- `url` ialah alamat akar tapak; `name` dan `author` digunakan untuk maklumat meta halaman.
- `from` menentukan bahasa sumber. Pembina menemui halaman daripada direktori bahasa tersebut, membaca status penerbitan, dan merekodkan masa pengubahsuaian teks asal.
- `lang.default` menetapkan bahasa yang digunakan apabila pelawat tiada padanan bahasa, lalai `en`, mesti tersenarai dalam senarai bahasa laman web. Semasa melawat halaman tanpa awalan bahasa, padankan pilihan tersimpan dahulu, kemudian padankan bahasa pelayar, dan akhirnya gunakan `lang.default`.
- `lang.order` menetapkan bahasa yang dikedudukan di bahagian atas mengikut susunan senarai. Contoh di atas meletakkan Inggeris dan Cina Ringkas di bahagian atas; satu bahasa hanya boleh ditetapkan sekali, dan bahasa yang tidak diaktifkan akan dilangkau.
- Bahasa lain disusun mengikut susunan terbina, manakala bahasa suai diletakkan paling akhir mengikut kod. Apabila `lang.order` dilepaskan, semua bahasa mengikuti susunan terbina. Pembina menjana `LANG_LI` yang telah disusun secara langsung; penyusunan tidak mengubah `lang.default`.
- `out` menentukan direktori akar output.
- `li` Konfigurasikan pautan luar bar atas mengikut urutan penulisan. Nama kunci bermula dengan huruf kecil dan boleh mengandungi huruf kecil, nombor, sempang dan garis bawah, yang sepadan dengan nama kelas ikon [LinkMenu](https://webc.site/zh/ui/LinkMenu). Nilainya ialah alamat HTTP atau HTTPS yang lengkap. Biarkan kosong untuk menyembunyikan entri; jika hanya terdapat satu item, pautan akan dibuka secara terus.
- Templat, kamus, entri, dan rekod sejarah masing-masing terletak di `pug/`, `i18n/`, `entry/`, dan `history.csv` dalam direktori tapak.
- `doc_comp` menentukan komponen yang digunakan untuk dokumen Markdown, lalai ialah `Code`, `H1`, `Md`, `O`.
- `css` ialah senarai helaian gaya global; mod `app` akan mengabaikannya.
- `math.font` ialah helaian gaya fon yang dimuatkan untuk halaman yang mengandungi formula, manakala `md` mengawal alamat asas pautan dokumen, direktori dan imej, serta tingkah laku pautan luar dalam tetingkap baharu.
- `favicon` mengawal fail sumber ikon tapak, warna latar, ruang kosong, nama dan warna tema; mod `app` tidak menjana ikon.
- `preview.host` dan `preview.port` ialah nilai lalai perkhidmatan pratonton.
- Lalai menggunakan `pug/404.pug` dan `view/http404.js` terbina untuk meranikan halaman 404; boleh ditimpa melalui `site/pug/404.pug` atau `site/view/http404.js` setempat, atau dilenyapkan dengan menetapkan `not_found: false` dalam `site.nt`.

### Konfigurasi sasaran dan penerbitan

Segmen `page`、`app` dan `s3` masing-masing menimpa konfigurasi mod yang bersepadu; `publish.js` di bawah direktori laman secara lalai mengekspor objek `{ page, app, s3 }` yang kemudiannya digabungkan ke konfigurasi sasaran yang berkaitan.

- `prefix` menetapkan awalan alamat sumber statik; `page` menggunakan `/a/` secara lalai, manakala `s3` mesti ditetapkan kepada alamat yang berbeza sumber daripada tapak.
- `cdn_out` menetapkan direktori sumber tempatan, hanya digunakan untuk output tempatan. `suffix` menetapkan akhiran sumber. Markdown sentiasa mengekalkan `.md`.
- `extensionless` mengawal sama ada akhiran sumber perlu ditinggalkan.
- `importmap` menetapkan pemetaan kebergantungan luaran. Nama dan alamat kedua-duanya mesti diakhiri dengan `/`, atau kedua-duanya tidak diakhiri dengan `/`. Mod `app` mesti membungkus semua kebergantungan terlebih dahulu dan tidak boleh mengekalkan pemetaan import.
- Dalam `publish.js`, konfigurasikan `s3.publish(assets, pages)`. Pembina mengumpul senarai lengkap dalam memori dan menunggu panggilan balik penerbitan selesai. Kedua-dua set objek menggunakan laluan sebagai kunci dan `[Buffer, jenis MIME]` sebagai nilai. Jika panggilan balik tidak dikonfigurasikan, hanya proses pembinaan yang dijalankan.
- S3 menjana dan memampatkan HTML mengikut bahasa. Pautan berbilang bahasa ditulis ke peta tapak.
- Grafik halaman utama dijaga dalam [wait.svg](../../src/svg/wait.svg). Semasa binaan, hanya satu salinan SVG diselitkan secara dalam; `.W:before` dan `.W:after` berkongsi alamat `data:` yang sama, tiada permintaan imej tambahan diperlukan. Dua lapisan cincin berputar pada kelajuan berbeza, memberikan kesan aliran pada tepi dalam. Mengubahsuai grafik akan mengubah semua HTML yang menggunakannya.
- Titik masuk tetap `/B.js` mendaftarkan peta import terlebih dahulu, kemudian memuatkan gaya dan skrip modul secara serentak. Selepas semua permintaan selesai, kelas `W` pada `body` dibuang. Apabila sistem diset untuk mengurangkan kesan dinamik, grafik kekal pegun; apabila skrip dilumpuhkan, teks statik dipaparkan terus.
- Apabila menerbitkan, tetapkan `Content-Type` mengikut jenis objek. Muat naik sumber hash terlebih dahulu. Semasa integrasi pertama, tulis `B.js` dahulu, kemudian tulis halaman biasa dan halaman utama. Bagi penerbitan seterusnya, tukar `B.js` selepas halaman utama. Tetapkan `Cache-Control: no-store` untuk `/B.js`, dan biarkan CDN serta pekerja perkhidmatan melangkau cache.
- `webc site s3 --preview` menyediakan halaman dan sumber statik terus dari memori, dengan melangkau panggilan balik penerbitan. Kecuali laluan akar, alamat yang berakhir dengan palang condong akan dialihkan ke alamat tanpa palang condong dengan kod 301, sambil mengekalkan parameter pertanyaan.

### Navigasi dan laluan

`nav` mentakrifkan item navigasi, dengan setiap item mengandungi `key`, `href` dan `match` yang pilihan. `key` sepadan dengan kunci terjemahan, `href` ialah laluan output halaman sasaran, manakala `match` digunakan untuk menentukan sama ada item semasa diserlahkan.

`route` mentakrifkan sumber dan output halaman, dengan setiap item mempunyai medan berikut:

- `src`: templat fail sumber, menyokong `{lang}`, `{name}` dan `{path}`. Jika ditinggalkan, ia dianggap sebagai halaman yang hanya mempunyai output.
- `out`: templat laluan output, boleh menggunakan pemegang tempat yang sama seperti `src`.
- `view`: nama paparan untuk render, secara lalai ialah `doc`.
- `ignore`: senarai nama fail atau laluan relatif yang diabaikan.
- `rss`: apabila ditetapkan kepada `true`, RSS lalai akan ditambah; nama saluran juga boleh dinyatakan.
- `back`: sasaran kembali, yang mengandungi `out`, kunci terjemahan `label` dan `mode` (`all` atau `mob`).
- `href_base`, `dir_base`, `img_base`: menindih alamat asas pautan dokumen, direktori dan imej.
- `ext_blank`: menindih sama ada pautan luar dibuka dalam tetingkap baharu.

Laman disusun secara stabil mengikut laluan output; bagi output yang sama, hanya sumber padanan pertama yang dipertahankan.

- Mod penerbitan (`page`、`app`、`s3`): penetapan `publish: false` di bahagian awal sumber akan menolak keseluruhan laluan dan mengecualikannya sepenuhnya daripada katalog komponen, kamus demonstrasi, indeks pelbagai bahasa, serta artefak output. Laman yang telah diterbitkan hendaklah menyediakan terjemahan untuk semua bahasa sasaran; jika terjemahan tiada, kosong, atau ditanda sebagai draf secara berasingan, proses pembinaan akan berhenti sebelum membersihkan direktori penerbitan dan menghimpun ralat. Sebelum pembinaan, sistem juga akan memeriksa kekurangan kata dalam pakej bahasa dan kamus.
- Mod pembangunan (`webc dev`): laman dan komponen yang ditanda `publish: false` masih memaparkan sinopsis, kandungan utama, dan demonstrasi, dengan label «Belum Diterbitkan» pada kad dan tajuk, tetapi tidak dimasukkan ke dalam `llms.txt`, `sitemap.xml`, atau RSS. Terjemahan yang hilang tidak menjejaskan pelayaran bahasa sedia ada; akses kepada laluan bahasa dokumen atau blog yang belum diterjemahkan akan mengulangkan 404.

## Indeks berbilang bahasa

Dalam `site.nt`, tetapkan `url` sebagai alamat penuh laman rasmi, contohnya `https://webc.site`. `page` dan `s3` masing-masing menerbitkan indeks bahasa dan peta laman di laman utama. Pelayan pembangunan menggunakan laluan `page`. Aplikasi luar talian hanya mengeluar `index.html` dan `app.js`.

- `/llms.txt` menyenaraikan entri indeks mengikut bahasa, dengan bahasa yang diakses secara lalai diletakkan di kedudukan teratas.
- `/zh/llms.txt` menyenaraikan tajuk, ringkasan, dan alamat Markdown secara berkumpulan mengikut dokumen, blog, dan komponen. Untuk bahasa lain, `zh` digantikan dengan kod bahasa yang sepadan.
- `/sitemap.xml` ialah indeks keseluruhan yang diserahkan kepada enjin carian. Setiap bahasa bermula dengan fail seperti `/zh/sitemap.xml.gz`. Apabila jumlah URL melebihi 50,000 atau saiz selepas nyahmampat melebihi 50 MiB, fail pecahan seperti `sitemap-2.xml.gz` akan terus dijana. Semasa penggunaan, fail gzip perlu disediakan seadanya untuk mengelakkan pemampatan semula.
- Setiap rekod peta laman web hanya memuatkan alamat URL piawai, menyenaraikan terjemahan yang tersedia dan menunjuk ke `lang.default` melalui `x-default`. Apabila teks sumber mempunyai rekod sejarah, `lastmod` akan ditulis. Terjemahan tanpa rekod pindaan bebas akan mengabaikan medan ini.

### Teks utama Markdown

Hanya halaman yang mempunyai fail sumber akan mengeksport teks utama. Pembinaan akan membuang metadata kepala, manakala fail repositori dan imej menggunakan semula alamat asas `md`.

- `page` terus menyediakan fail seperti `/zh/index.md`, `/zh/doc/dev.md`. Teks utama boleh saling dipautkan melalui laluan-laluan ini.
- Mod S3 meletakkan kandungan utama dalam koleksi sumber, dengan nama kunci `<hash>.md` dan jenis `text/markdown; charset=utf-8`. Pembina terlebih dahulu menentukan alamat kandungan utama, kemudian menjana halaman dan indeks yang merujuk kepada alamat tersebut.
- Dalam mod `s3`, pautan silang antara dokumen dalam teks utama mengarah kepada laman web bahasa sepadan, elakkan nama fail dua dokumen saling bergantung. Laman web menyediakan alamat Markdown versi semasa.

Halaman web merujuk kepada indeks bahasa melalui `rel="describedby"`, dan merujuk kepada kandungan utama melalui `rel="alternate" type="text/markdown"`. Apabila menukar halaman atau bahasa, alamat standard, pautan silang bahasa, ringkasan perkongsian, dan data berstruktur akan dikemas kini secara serentak. Halaman 404 ditanda sebagai `noindex`.

Rujukan format: [cadangan llms.txt](https://llmstxt.org/), [protokol peta tapak](https://www.sitemaps.org/protocol.html), dan [Garis Panduan Google untuk Halaman Web Berbilang Bahasa](https://developers.google.com/search/docs/specialty/international/localized-versions).

## Fail awam

Direktori `public/` di akar projek sepadan dengan laluan akar laman web. Semasa pembangunan, Rsbuild menyediakan fail tersebut. `page` menyalinnya ke direktori output, manakala mod S3 membacanya ke dalam koleksi objek tapak utama. Aplikasi luar talian tidak mengandungi fail-fail ini.

- Ikon tapak membaca `logo.svg` daripada direktori tapak. Pembinaan tempatan menyalin fail sumber sebagai `public/favicon.svg`. Mod S3 menjana objek dengan nama yang sama dalam memori. Kedua-dua mod akan menjana `favicon.ico`, PNG, dan senarai aplikasi. Pelayar membaca ikon tab daripada `/favicon.ico`.
- Pelayan pembangunan memantau fail sumber ikon. Selepas fail disimpan, ikon dijana semula secara automatik dan halaman dimaklumkan untuk dimuat semula. Jika SVG tidak dapat dihurai buat sementara waktu, versi ikon sebelumnya dikekalkan, dan kemas kini disambung semula selepas masalah diperbetulkan.
- Manifes aplikasi menyediakan ikon lutsinar dan ikon yang boleh dipotong masing-masing untuk saiz 192 dan 512 piksel. Ikon yang boleh dipotong dan ikon sentuhan Apple menggunakan `favicon.bg` sebagai warna latar. `favicon.pad` mewakili ruang kosong sebelah pada kanvas 64 unit, dengan nilai lalai 12. Ikon yang boleh dipotong perlu mempunyai sekurang-kurangnya 14 unit ruang kosong untuk memastikan empat penjuru corak segi empat sama berada dalam [zon selamat bulat](https://www.w3.org/TR/appmanifest/#icon-masks).
- Hantar fail sumber ikon, konfigurasi tapak dan fail awam yang diselenggara secara manual. Ikon dan manifes aplikasi yang dijana secara automatik di bawah `public/` tidak perlu dihantar; nama failnya terdapat dalam `.gitignore` pada direktori akar projek.
- Semasa permulaan pertama, `robots.txt` yang hilang akan dicipta, dan sebarang pengubahsuaian manual yang dibuat selepas itu akan dikekalkan. Apabila nama domain berubah, sila kemas kini alamat peta tapak di dalamnya secara serentak.
- Fail pengesahan domain boleh diletakkan di bawah `public/`. Peta tapak dan RSS dijana berdasarkan laluan dan tidak perlu diselenggara secara manual.

## Eksport bantuan

Apabila mengimport mengikut laluan, antara muka bantuan pembinaan berikut juga akan didedahkan:

- `confLoad(options)` dalam `@webc.site/site/conf.js`: parameter termasuk `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `out`, `cdn_out`, `cdn_prefix`, `suffix`, `mode`, `extensionless`, `importmap`, dan mengembalikan konfigurasi tapak yang telah dinormalkan.
- `@webc.site/site/dev.js` secara lalai mengeksport fungsi permulaan pelayan pembangunan, dengan parameter termasuk `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `cache_dir`, `port`, dan `host`.
- `routeScan(conf)` dalam `@webc.site/site/route.js`: mengembalikan `{ comp_li, lang_li, page_li, draft_comp_li }`.
- `publicCopy({ public_dir, out_dir, worker_file })` dalam `@webc.site/site/public.js` menyalin fail awam dan membina Service Worker; `faviconWatch(conf, cache_dir, reload)` memantau fail sumber ikon.
- `historyRead(csv_path)` dalam `@webc.site/site/history.js` membaca sejarah halaman; `historySync(csv_path, item_li, cwd, now_iso?)` menggabungkan dan menulis semula sejarah.
- [Alat baris perintah](https://www.npmjs.com/package/@webc.site/cli) telah dikonfigurasikan dengan panggilan balik untuk terjemahan dan penerbitan komponen.
