# Antara muka pembinaan tapak

Membina konfigurasi tapak, dokumen Markdown, demonstrasi komponen dan sumber awam menjadi tapak statik yang boleh digunakan, sambil menghasilkan pulau interaktif, pek bahasa, peta tapak dan ikon yang dimuatkan mengikut keperluan. Menyokong tiga mod: `page`, `app` dan `s3`.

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
- `setUiDir(dir)` menentukan direktori komponen; jika ditinggalkan, ia menggunakan `ui_dir` atau `ui` dalam konfigurasi.
- `setFromLang(lang)` menentukan bahasa sumber; jika ditinggalkan, ia menggunakan `from` atau `zh` dalam konfigurasi.
- `setMode(mode)` memilih `page`, `app` atau `s3`, lalai ialah `page`.
- `setOut(dir)` menentukan direktori akar output; jika ditinggalkan, ia menggunakan `out` dalam konfigurasi. Output sebenar terletak di `<out>/<mode>`, dan untuk `s3` ia juga berada di bawah `www`. Pembinaan akan membersihkan direktori output bagi mod semasa.
- `setCacheDir(dir)` menentukan direktori akar cache, lalai ialah `.cache/webc-site`.
- `setExt(ext)` menetapkan sambungan laluan halaman, lalai ialah rentetan kosong; mod `app` tidak pernah menambah sambungan.
- `setImportmap(enable = true)` mengawal sama ada pemetaan import dalam konfigurasi digunakan, lalai diaktifkan.
- `setExtensionless(enable)` mengawal sama ada akhiran sumber statik ditinggalkan; jika ditinggalkan, ia menggunakan nilai dalam konfigurasi, dan `s3` secara lalai meninggalkannya.
- `setTran(enable)` mengawal sama ada panggilan balik terjemahan dilaksanakan sebelum pembinaan; jika ditinggalkan, ia menggunakan `tran` dalam konfigurasi.
- `setWriteHistory(enable = true)` mengawal sama ada sejarah halaman ditulis; apabila dimatikan, ia hanya membaca sejarah sedia ada.

### Sumber statik

- `setCdnOut(dir)` menetapkan direktori output sumber.
- `setCdnPrefix(prefix)` menetapkan awalan alamat sumber, dan akan melengkapkan palang di hujungnya.
- `setSuffix(suffix)` menentukan akhiran seragam; `setJsSuffix`, `setCssSuffix`, `setJsonSuffix`, `setWoff2Suffix`, `setSvgSuffix`, `setPngSuffix` dan `setBinSuffix` masing-masing mengatasi jenis sumber yang sepadan.
- `setEmit(emit)` menyesuaikan penulisan sumber secara tersuai. `emit(buf, kind, ext, hash)` menerima kandungan sumber, nombor jenis, akhiran dan hash kandungan, lalu mengembalikan kunci sumber. Jika ditinggalkan, sumber ditulis ke direktori sumber; mod `s3` juga akan memanggil `upload(key, buf, mime)`.
- `setConcurrency(n = 16)` menetapkan bilangan penulisan sumber secara serentak.

### Pratonton dan panggilan balik

- `setPreview(enable)` memulakan perkhidmatan pratonton tempatan selepas pembinaan.
- `setHost(host)` dan `setPort(port)` menentukan alamat dan port pendengaran pratonton; jika ditinggalkan, ia menggunakan `preview.host` dan `preview.port` dalam konfigurasi.
- `setTranslate(translate)` mendaftar fungsi terjemahan. Apabila terjemahan diaktifkan, `translate(conf)` dipanggil sebelum pembinaan.
- `setPublish(publish)` mendaftar fungsi penerbitan komponen. Dalam mod `page`, `publish(conf, cacheDir, version)` dipanggil.

## Hasil pembinaan

`await job.build()` mengembalikan ringkasan pembinaan kali ini:

- `mode`: mod pembinaan semasa.
- `out_dir` dan `cdn_out_dir`: laluan mutlak direktori akar tapak dan direktori sumber statik.
- `comp_li`: senarai nama komponen yang terlibat dalam pembinaan.
- `lang_li`: senarai bahasa yang dibina.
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

- `url` ialah alamat akar tapak; `name` dan `author` digunakan untuk maklumat meta halaman.
- `from`, `out`, `ui_dir`, `ext` menyediakan nilai lalai pembinaan, yang boleh ditindih oleh kaedah tugasan.
- `pug`, `view`, `i18n`, `entry`, `history`, `public` ialah lokasi relatif kepada direktori tapak atau direktori akar projek.
- `doc_comp` menentukan komponen yang digunakan untuk dokumen Markdown, lalai ialah `Code`, `H1`, `Md`, `O`.
- `css` ialah senarai helaian gaya global; mod `app` akan mengabaikannya.
- `math.font` ialah helaian gaya fon yang dimuatkan untuk halaman yang mengandungi formula, manakala `md` mengawal alamat asas pautan dokumen, direktori dan imej, serta tingkah laku pautan luar dalam tetingkap baharu.
- `favicon` mengawal fail sumber ikon tapak, warna latar, ruang kosong, nama dan warna tema; mod `app` tidak menjana ikon.
- `preview.host` dan `preview.port` ialah nilai lalai perkhidmatan pratonton.
- `not_found.view` menentukan paparan halaman 404; jika ditinggalkan, sistem akan menyemak sama ada `pug/404.pug` wujud.

### Konfigurasi sasaran dan penerbitan

Segmen `page`, `app` dan `s3` masing-masing menindih konfigurasi bagi mod yang sepadan; modul JS yang dirujuk oleh `publish` secara lalai mengeksport objek `{ page, app, s3 }` dan menggabungkannya ke atas konfigurasi sasaran yang berkenaan.

- `prefix` menetapkan awalan alamat sumber statik; `page` menggunakan `/a/` secara lalai, manakala `s3` mesti ditetapkan kepada alamat yang berbeza sumber daripada tapak.
- `cdn_out` menetapkan direktori output sumber statik, `suffix` menetapkan akhiran sumber, dan `ext` menetapkan sambungan laluan halaman.
- `extensionless` mengawal sama ada akhiran sumber perlu ditinggalkan.
- `importmap` menetapkan pemetaan kebergantungan luaran. Nama dan alamat kedua-duanya mesti diakhiri dengan `/`, atau kedua-duanya tidak diakhiri dengan `/`. Mod `app` mesti membungkus semua kebergantungan terlebih dahulu dan tidak boleh mengekalkan pemetaan import.
- `s3.upload` menerima kunci sumber, kandungan dan jenis MIME untuk memuat naik sumber statik. Jika ditinggalkan, sumber hanya ditulis ke direktori tempatan.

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

Halaman Markdown yang mempunyai `publish: false` dalam Frontmatter akan dilangkau. Halaman disusun secara stabil mengikut laluan output, dan hanya sumber padanan pertama dikekalkan bagi output yang sama.

## Fail awam

`public/` pada direktori akar projek sepadan dengan laluan akar laman web. Semasa pembangunan, fail disediakan secara langsung oleh Rsbuild; semasa membina `page` dan `s3`, fail disalin ke direktori akar tapak. Mod `app` luar talian tidak mengandungi fail-fail ini.

- Ikon tapak secara lalai dibaca daripada `site/logo.svg`; laluan relatif kepada fail konfigurasi tapak boleh ditentukan menggunakan `favicon.src`. Semasa pembinaan, fail sumber disalin terus sebagai `public/favicon.svg`, dan `favicon.ico`, PNG serta manifes aplikasi dijana. Pelayar membaca ikon tab daripada `/favicon.ico`.
- Pelayan pembangunan memantau fail sumber ikon. Selepas fail disimpan, ikon dijana semula secara automatik dan halaman dimaklumkan untuk dimuat semula. Jika SVG tidak dapat dihurai buat sementara waktu, versi ikon sebelumnya dikekalkan, dan kemas kini disambung semula selepas masalah diperbetulkan.
- Manifes aplikasi menyediakan ikon lutsinar dan ikon yang boleh dipotong masing-masing untuk saiz 192 dan 512 piksel. Ikon yang boleh dipotong dan ikon sentuhan Apple menggunakan `favicon.bg` sebagai warna latar. `favicon.pad` mewakili ruang kosong sebelah pada kanvas 64 unit, dengan nilai lalai 12. Ikon yang boleh dipotong perlu mempunyai sekurang-kurangnya 14 unit ruang kosong untuk memastikan empat penjuru corak segi empat sama berada dalam [zon selamat bulat](https://www.w3.org/TR/appmanifest/#icon-masks).
- Hantar fail sumber ikon, konfigurasi tapak dan fail awam yang diselenggara secara manual. Ikon dan manifes aplikasi yang dijana secara automatik di bawah `public/` tidak perlu dihantar; nama failnya terdapat dalam `.gitignore` pada direktori akar projek.
- Semasa permulaan pertama, `robots.txt` yang hilang akan dicipta, dan sebarang pengubahsuaian manual yang dibuat selepas itu akan dikekalkan. Apabila nama domain berubah, sila kemas kini alamat peta tapak di dalamnya secara serentak.
- Fail pengesahan domain boleh diletakkan di bawah `public/`. Peta tapak dan RSS dijana berdasarkan laluan dan tidak perlu diselenggara secara manual.

## Eksport bantuan

Apabila mengimport mengikut laluan, antara muka bantuan pembinaan berikut juga akan didedahkan:

- `confLoad(options)` dalam `@webc.site/site/conf.js`: parameter termasuk `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `out`, `ext`, `cdn_out`, `cdn_prefix`, `suffix`, `mode`, `extensionless`, `importmap`, dan mengembalikan konfigurasi tapak yang dinormalkan.
- `@webc.site/site/dev.js` secara lalai mengeksport fungsi permulaan pelayan pembangunan, dengan parameter termasuk `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `ext`, `cache_dir`, `port` dan `host`.
- `routeScan(conf)` dalam `@webc.site/site/route.js`: mengembalikan `{ comp_li, lang_li, page_li }`.
- `publicCopy({ public_dir, out_dir, worker_file })` dalam `@webc.site/site/public.js` menyalin fail awam dan membina Service Worker; `faviconWatch(conf, cache_dir, reload)` memantau fail sumber ikon.
- `historyRead(csv_path)` dalam `@webc.site/site/history.js` membaca sejarah halaman; `historySync(csv_path, item_li, cwd, now_iso?)` menggabungkan dan menulis semula sejarah.
- [Alat baris perintah](https://www.npmjs.com/package/@webc.site/cli) telah dikonfigurasikan dengan panggilan balik untuk terjemahan dan penerbitan komponen.
