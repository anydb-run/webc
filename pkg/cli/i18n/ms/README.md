# @webc.site/cli

Alat baris perintah `webc`, bertanggungjawab untuk penjanaan rangka kerja komponen, penyahpepijatan kemas kini panas, pembinaan komponen Web bebas dua langkah, muat turun dan pemasangan komponen tanpa npm, kompilasi terjemahan berbilang bahasa serta pembinaan tapak paparan statik.

Setiap subperintah turut dieksport sebagai modul mengikut laluan, dan boleh dipanggil secara pengaturcaraan dalam skrip Node atau Bun.

## Pemasangan

Pasang alat baris perintah global (perlu pasang [Bun](https://bun.sh/) terlebih dahulu):

```sh
bun i -g @webc.site/cli
```

## Penggunaan

Cipta dan pratonton satu komponen atau tapak paparan penuh:

```sh
# Jana komponen, gaya, entri perkataan dan templat demonstrasi di bawah ui/Alert
webc new Alert

# Mulakan pelayan pembangunan tapak paparan seluruh pustaka
webc dev

# Mulakan pelayan penyahpepijatan komponen tunggal
webc dev Copy
```

Jalankan `webc add api` untuk memasang konfigurasi lalai bagi permintaan tapak, kod pengesahan dan tetingkap timbul log masuk. Setiap modul yang terlibat dalam pemulaan akan menyimpan fail `default.js` tersendiri; penginstalan semula selepas pengubahsuaian setempat akan mengekalkan perubahan ini. Penggunaan `--force` akan menindih pengubahsuaian setempat. Rujuk [Pemulaan Seluruh Tapak](https://webc.site/zh/ui/api) untuk butiran lanjut.

Bina komponen bebas dalam dua langkah, kemudian muat turun ke direktori sasaran.

```sh
# Langkah pertama: Kompil ui/ kepada komponen boleh muat turun yang boleh dibaca, menggunakan laluan relatif dan tanpa kebergantungan npm (dist/dl)
webc dl

# Langkah kedua: Jana daripada dist/dl produk termampat yang boleh diimport melalui URL dalam talian untuk penerbitan CDN/npm (dist/pub)
webc pub

# Muat turun Copy dan komponen kebergantungannya daripada CDN npm lalai ke src/ui (tanpa mengubah package.json)
webc add Copy

# Muat turun hanya bahasa yang diperlukan, serta sesuaikan sumber atau direktori output
webc add I18n --lang zh,en -o public/ui --src https://example.com/c/Copy.js
```

Terjemah dan bina tapak paparan atau pek bahasa：

```sh
# Sahkan sintaks .nt dan laksanakan terjemahan tambahan melalui @i18n.site/sdk
webc tran

# Hanya kompil pakej bahasa ke dist/i18n
webc i18n

# Bina tapak paparan bebas (eksport serentak pek komponen dalam talian /c/ dan pek bahasa demonstrasi muat-tandas mengikut komponen), boleh memulakan pratonton tempatan
webc site --preview
```

## Parameter baris perintah

### `new <name>`

Jana rangka kerja komponen berfungsi tulen dalam direktori komponen yang ditentukan, sambil mencipta `i18n/<from>/README.md`、`i18n/<from>/_.nt`、`demo/_.js`、`demo/_.styl` dan `demo/i18n/<from>/_.nt`.

- `<name>`: Parameter kedudukan wajib, nama komponen
- `--ui-dir`: Direktori akar pustaka komponen, lalai `ui`
- `--from`: Kod bahasa sumber, lalai `zh`

### `dev [comp]`

Mulakan pelayan pembangunan untuk penyahpepijatan terpencil komponen tunggal atau tapak paparan.

- `[comp]`: Nama komponen pilihan; jika ditinggalkan, mulakan perkhidmatan paparan keseluruhan tapak
- `--ui-dir`: Direktori akar pustaka komponen, lalai `ui`
- `--site-dir`: Direktori kod sumber tapak paparan, lalai `site`
- `--conf, -c`：Laluan fail konfigurasi tapak, secara lalai membaca `<site-dir>/site.nt`
- `--from`: Kod bahasa sumber, lalai `zh`
- `--ext`：Timpa sambungan laluan tapak
- `--port`：Port penyahpepijatan Web, lalai `3000`
- `--host`: Alamat hos yang didengar, lalai `127.0.0.1`

### `dl`

Binaan langkah pertama: Kompil direktori komponen kepada direktori ESM bebas yang boleh dibaca dan tanpa kebergantungan npm (`<Comp>/_.js`, `<Comp>/_.css`, `<Comp>/i18n/<lang>.js`, masa jalanan kongsi `_/` dan `manifest.json`).

- `--ui-dir`: Direktori akar pustaka komponen, lalai `ui`
- `--from`: Kod bahasa sumber, lalai `zh`
- `--out`: Direktori output, lalai `dist/dl`
- `--tran`: Laksanakan terjemahan tambahan `tran` sebelum binaan, lalai `false`

### `pub`

Binaan langkah kedua: Hanya baca direktori output `dl` untuk menjana pakej penerbitan dua lapisan yang mengandungi `<Comp>.js` termampat di direktori akar (CSS dalam talian, `svg/<hash>.js` yang dipisahkan dan dinyahduplikasi, `i18n/<Comp>/<lang>.js` bagi setiap komponen) serta subdirektori `dl/`.

- `--dl`: Direktori hasil binaan langkah pertama, lalai `dist/dl`
- `--out`: Direktori output pakej penerbitan, lalai `dist/pub`
- `--name`: Nama pakej dalam `package.json` yang dijana, lalai `@webc.site/ui`
- `--ver`: Tentukan nombor versi pakej; jika ditinggalkan, baca `package.json` direktori kerja semasa atau kembali kepada `0.1.0`

### `add <comp..>`

Muat turun komponen tanpa npm dan kebergantungan transitif daripada hasil `dl` langkah pertama ke direktori sasaran, tanpa mengubah `package.json` hos, serta kekalkan `cache.csv` dalam direktori output untuk melindungi fail yang diubah suai secara manual di tempatan (jika pengubahsuaian tempatan dikesan, ia akan dilangkau secara lalai dan tidak ditindih).

- `<comp..>`: Parameter kedudukan wajib, menyokong nama komponen (`Copy`), nama pakej terhad (`@scope/pkg@ver/Comp`) atau URL dalam talian
- `--from, --src`：Sumber komponen, menyokong nama pakej npm, direktori tempatan atau alamat HTTP jauh, secara lalai `@webc.site/ui`
- `-o, --out`: Direktori sasaran untuk penulisan, lalai `src/ui`
- `--lang`: Tentukan senarai kod bahasa yang dimuat turun (bahasa sumber akan sentiasa dikekalkan; jika ditinggalkan, semua bahasa yang tersedia akan dimuat turun)
- `--force`: Paksa tindih jika terdapat fail yang diubah suai secara manual di tempatan, lalai `false`

Komponen berbilang bahasa akan bergantung pada import relatif `$i18n/_.js`. `webc dl` akan mengkompilasi titik masuk komponen, modul JS pembantu yang dirujuk oleh titik masuk, dan makro `$i18n` dalam `default.js`. `webc add` akan memasang modul ini secara automatik; untuk pemasangan berasingan, gunakan `webc add '$i18n'`. Selepas diterbitkan ke CDN, fail yang sepadan ialah `$i18n.js`.

### `site [mode]`

Pilih mod binaan menggunakan `webc site app`, `webc site page` atau `webc site s3`. Jika tiada mod dinyatakan, `page` akan dibina. Dalam repositori, `bun site` boleh digunakan sebagai ganti `webc site`.

```text
dist/site/
  app/
    index.html
    app.js
  page/
    index.html
    zh/doc/dev/index.html
    a/<hash>.js
    a/<hash>.css
    a/<hash>.json
    c/Copy.js
  s3/
    www/
      index.html
      zh/doc/dev/index.html
      favicon.svg
      robots.txt
      sitemap.xml
    assets/<hash>
    mime.json
```

- `app` sesuai untuk WebView mudah alih. Titik masuk menggunakan laluan dalam format `#/zh/doc/dev`. Data halaman, demonstrasi, entri dan kebergantungan kod digabungkan ke dalam satu fail JS. Gaya disematkan dalam pakej, menggunakan fon sistem. Antara muka perniagaan masih disediakan oleh aplikasi.
- `page` akan menerbitkan keseluruhan `page/` ke direktori akar tapak. Setiap laluan secara lalai akan menjana `index.html` dalam direktori berkenaan; akses kepada `/zh/doc/dev` membolehkan dokumen yang telah diprapaparkan dibaca. Pautan dalaman akan memuatkan JSON mengikut keperluan. Fail 404, RSS, peta tapak, ikon dan pakej komponen `/c/` akan dikekalkan.
- `s3` terlebih dahulu memuat naik objek dalam `assets/` ke domain sumber berasingan mengikut `Content-Type` yang dinyatakan dalam `mime.json`, kemudian menerbitkan `www/`. Domain sumber perlu membenarkan tapak utama membaca merentasi domain, dan skop kuki tapak utama tidak boleh merangkumi domain sumber tersebut. Fail HTML dan SEO kekal di tapak utama.

Tulis tetapan penerbitan ke `site/site.nt`; apabila menukar mod, hanya hantar nama mod.

```nt
out: dist/site
ui_dir: ui
from: zh
publish: publish.js

preview:
  host: 127.0.0.1
  port: 4173

page:
  prefix: /a/

s3:
  prefix: https://assets.example.org/
  extensionless: true
```

- `out` ialah direktori akar output yang dikongsi oleh ketiga-tiga mod. `ui_dir` menentukan direktori pustaka komponen, manakala `from` menentukan bahasa sumber.
- `page.prefix` menentukan laluan sumber, dengan lalai `/a/`. Jika ditukar kepada `/static/`, sumber juga akan ditulis ke `page/static/`.
- Isi `s3.prefix` dengan domain sumber berasingan dan laluan. Gantikan domain contoh sebelum penerbitan. Tetapkan `s3.extensionless` kepada `false` untuk mengekalkan sambungan asal pelbagai jenis fail.
- Kedua-dua mod laman web boleh menetapkan `ext: .html` untuk mengekalkan sambungan halaman, dan menetapkan `cdn_out` untuk menentukan direktori output sumber berasingan. Direktori output dianalisis secara relatif kepada direktori kerja dan akan dibersihkan semasa pembinaan; sila gunakan direktori khas.
- Tetapkan `tran: true` pada peringkat teratas untuk menjalankan terjemahan berperingkat sebelum pembinaan; ia dimatikan secara lalai.

`publish` merujuk kepada fail konfigurasi JS dalam direktori yang sama dengan `site.nt` dan dimuatkan semasa pembinaan. Contoh di bawah menyebabkan Page membungkus kebergantungan, manakala S3 memuatkan `icode` versi tertentu daripada jsDelivr. Jika Page juga menggunakan pemetaan yang sama, tambah `page: { importmap }` dalam objek eksport.

```js
const importmap = {
  '@i18n.site/icode/': 'https://cdn.jsdelivr.net/npm/@i18n.site/icode@0.1.5/'
}

export default {
  s3: { importmap }
}
```

- Kunci dalam `importmap` boleh memadankan modul secara tepat, atau menggunakan awalan pakej yang diakhiri dengan `/` untuk memadankan sublaluan. Nilai pemetaan awalan juga mesti diakhiri dengan `/`. Jika pemetaan tidak dinyatakan, kebergantungan setempat akan dibungkus. App sentiasa membungkus kebergantungan.
- Secara lalai, fail hanya disimpan pada cakera. Untuk memuat naik semasa pembinaan, tambahkan `async upload(key, buf, mime)` pada tetapan `s3` dalam JS. Tulis `buf` secara asal ke objek yang sepadan dengan `prefix + key`, dan tetapkan `Content-Type` kepada `mime`. Pembina akan menunggu sehingga muat naik selesai; kegagalan muat naik perlu mencetuskan pengecualian. Nilai pulangan tidak digunakan untuk penamaan.
- Nama sumber diperoleh daripada hash kandungan akhir. Pembina memproses fail yang dirujuk terlebih dahulu, kemudian menulis semula rujukan dan mengira hash fail peringkat lebih tinggi. Jika pembentukan berkeping-keping menyebabkan gelung, pembinaan akan gagal dan senarai rantaian rujukan akan dipaparkan.

```sh
webc site app
webc site page --preview
webc site s3
```

- `--conf` atau `-c` menentukan fail konfigurasi tapak; secara lalai, `site/site.nt` akan dibaca.
- `--preview` memulakan perkhidmatan pratonton selepas pembinaan; alamat pendengaran ditentukan oleh `preview.host` dan `preview.port`.

### `i18n`

Imbas semua entri komponen dalam direktori, kemudian kompil dan jana pek bahasa dalam mod pembangunan mengikut modul komponen atau dalam mod pengeluaran dengan ringkasan berdasarkan hash kandungan.

- `--dir`: Tatasusunan direktori untuk diimbas, lalai `['ui']`
- `--from`: Kod bahasa sumber fallback, lalai `zh`
- `--mode`: Mod kompilasi, menyokong `prod` dan `dev`, lalai `prod`
- `--suffix`: Akhiran nama fail pakej pengeluaran; tetapkan kepada rentetan kosong untuk mengeluarkan nama hash tulen, lalai `.js`
- `--out`: Direktori output tempatan, lalai `dist/i18n`
- `--s3`: Muat naik pek bahasa pengeluaran ke storan objek dan tulis pautan yang dikembalikan ke dalam `lang_map`, lalai `false`
- `--tran`: Panggil terjemahan `tran` sebelum kompilasi, lalai `false`
- `--include-demo`: Sama ada untuk menyertakan entri dalam direktori `demo`, lalai `false`

### `tran`

Gunakan [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile) terlebih dahulu untuk mengesahkan sintaks `.nt` satu lapisan dan pemboleh ubah interpolasi, kemudian panggil [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk) untuk menerjemah entri dan dokumen.

- `--dir`: Tatasusunan direktori yang perlu diterjemah; jika kosong dan `i18n.nt` wujud, laksanakan mengikut peraturan fail konfigurasi
- `-c, --conf`: Tentukan laluan fail konfigurasi tugasan
- `--from`: Kod bahasa sumber, lalai `zh`
- `-t, --to`: Tentukan tatasusunan kod bahasa sasaran, menyokong pemisahan koma atau penghantaran berulang
- `--api-conf`: Laluan fail konfigurasi antara muka model (lalai membaca `I18N_API_CONF` atau direktori konfigurasi sistem `i18n.site/api.nt`)
- `-j, --jobs`: Had selari terjemahan global
- `--theirs`: Apabila terdapat tanda konflik Git, utamakan bahagian yang digabungkan, lalai `false`
- `--purge`: Kosongkan cache terjemahan direktori sasaran dan keluar tanpa meminta antara muka terjemahan, lalai `false`
- `--check`: Laksanakan pengesahan struktur `.nt` sebelum terjemahan; boleh langkau dengan `--no-check`, lalai `true`
- `--plain`: Memaksa output kemajuan terjemahan secara baris demi baris; secara lalai, bar kemajuan akan disegarkan secara automatik dalam terminal, nilai lalai `false`
- `--quiet`: Menutup output kemajuan terjemahan masa nyata, lalai `false`
- `--retry`：Bilangan pusingan percubaan semula pelengkap automatik apabila sebahagian fail gagal, lalai `3`

## Antara muka pengaturcaraan

Modul subperintah masing-masing terletak di `@webc.site/cli/cmd/`. Secara lalai, fungsi yang dieksport menerima objek pilihan atau parameter mengikut kedudukan, dengan nama parameter dalam bentuk ular yang sepadan dengan pilihan baris perintah.

- `cmd/new.js`: `new(name, cwd = process.cwd(), ui_dir = 'ui', from_lang = 'zh')`, menjana direktori komponen dan mengembalikan laluan mutlaknya.
- `cmd/dev.js`: `dev({ comp, cwd, ui_dir, site_dir, conf, from_lang, ext, cache_dir, port, host })`, secara lalai `comp` adalah kosong, `port` ialah `3000`, dan `host` ialah `127.0.0.1`. Ia mengembalikan `{ web, url }`; mod tapak penuh juga menyertakan `conf` yang telah dinormalkan.
- `cmd/dl.js`: `dl({ ui_dir, cwd, from_lang, out, tran })`, secara lalai outputnya ialah `dist/dl`, dan ia mengembalikan `{ out_dir, comp_li, manifest }`.
- `cmd/pub.js`: `pub({ dl_dir, cwd, out, name, version })`, secara lalai ia membaca `dist/dl` dan menghasilkan output ke `dist/pub`. Nama pakej ialah `@webc.site/ui`, dan ia mengembalikan `{ out_dir, name, version, comp_li }`.
- `cmd/add.js`: `add({ comp_li, cwd, from, out, lang_li, force, fetchFn, cdn_li })`, secara lalai sumbernya ialah `@webc.site/ui` dan outputnya ialah `src/ui`. `fetchFn` boleh menggantikan permintaan rangkaian, manakala `cdn_li` menentukan senarai hos CDN. Ia mengembalikan `{ comp_li, written_li, skipped_li, kept_li, pkg_path, pkg_added, pkg_upgraded, out_dir }`.
- `cmd/i18n.js`: `i18n({ dir_li, cwd, from_lang, mode, suffix, out, s3, tran, api, to_li, include_demo })`, secara lalai ia mengimbas `['ui']`, menggunakan mod `prod`, dan menghasilkan output ke `dist/i18n`. Ia mengembalikan `{ manifest, lang_map, asset_li, diag_li }`.
- `cmd/tran.js`: `tran({ cwd, conf, dir_li, from_lang, to_li, api, api_conf, jobs, theirs, clear, check, plain, quiet, retry, on_progress })`. Apabila `clear` bernilai benar, ia mengembalikan `{ cleared }`; jika tidak, ia mengembalikan hasil terjemahan SDK. `on_progress(ev)` menerima peristiwa kemajuan, dengan medan peristiwa termasuk `kind`, `done`, `total`, `hit`, `fail`, `out`, dan `msg`. Modul ini juga mengeksport `progressRender(plain, out)`, yang mengembalikan fungsi balik paparan kemajuan.
- `cmd/site.js`: `site(cwd)` mengembalikan tugasan pembinaan tapak yang telah dikonfigurasikan dengan fungsi balik terjemahan dan fungsi balik penerbitan komponen. Ia boleh disambung secara berantai dan kemudian dipanggil dengan `build()`.

Nilai lalai untuk pilihan tertumpu di `@webc.site/cli/const.js`, termasuk `DEFAULT_UI_DIR`, `DEFAULT_FROM`, `DEFAULT_OUT`, `DEFAULT_DL_OUT`, `DEFAULT_PUB_OUT`, `DEFAULT_DEST`, `DEFAULT_PKG`, `DEFAULT_SUFFIX`, dan `DEFAULT_RETRY`.

## Fail konfigurasi

### Konfigurasi tugasan terjemahan `i18n.nt`

Apabila menjalankan `webc tran` tanpa menentukan `--dir`, cari `i18n.nt` dalam direktori kerja:

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir`: Laluan direktori `i18n` yang perlu diimbas atau corak wildcard
- `from`: Kod bahasa sumber
- `to`: Senarai kod bahasa sasaran; jika ditinggalkan, terjemah ke semua bahasa yang disokong

Konfigurasi antara muka model `api.nt`, glosari istilah `i18n.term.nt` dan mekanisme cache terjemahan diuruskan secara bersepadu oleh [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

### Pemboleh ubah persekitaran untuk muat naik storan objek

Apabila menjalankan `webc i18n --s3`, pakej bahasa akan dimuat naik mengikut hash kandungan melalui [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up). Gunakan `--suffix` untuk menentukan sama ada objek dengan sambungan atau tanpa sambungan yang akan ditulis.
