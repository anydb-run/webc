# @webc.site/cli

Alatan baris perintah `webc`, bertanggungjawab penjanaan skeleta komponen, pengujian muat semula dinamik, pembinaan komponen Web berdikari dua-langkah, penyegerakan komponen berasaskan Git dan pautan lembut laluan relatif, pengkompailan terjemahan pelbagai bahasa serta pembinaan laman paparan statik.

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

Membina komponen berdikari dalam dua langkah, atau menyegerakan komponen pautan lembut dari repositori `webc` dalam direktori induk.

```sh
# Langkah pertama: Kompil ui/ kepada komponen boleh muat turun yang boleh dibaca, menggunakan laluan relatif dan tanpa kebergantungan npm (dist/dl)
webc dl

# Langkah kedua: Jana daripada dist/dl produk termampat yang boleh diimport melalui URL dalam talian untuk penerbitan CDN/npm (dist/pub)
webc pub

# Klon atau kemaskini ../webc dalam direktori induk, imbas rujukan projek dan pautkan lembut komponen beserta ketergantungan transitifnya ke ext/webc
webc add

# Pautkan lembut komponen yang dinyatakan secara eksplisit, atau langkau `git pull` dan guna semula repositori setempat
webc add Copy --no-pull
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

Huruf pertama menentukan jenis scaffold. Direktori sedia ada tidak akan ditindih.

- `webc new motionCurve` menggunakan penamaan camel case kecil, menjana titik masuk skrip tulen `_.js` dan `i18n/<from>/README.md` yang ditunda penerbitannya.
- `webc new Alert` menggunakan penamaan camel case besar, menjana titik masuk komponen, gaya, dokumen keterangan, entri kamus komponen dan demonstrasi berasingan.

- `<name>`: Parameter kedudukan wajib, nama komponen
- `--ui-dir`: Direktori akar pustaka komponen, lalai `ui`
- `--from`: Kod bahasa sumber, lalai `zh`
- `--cat`: nama kategori yang ditulis ke `site/compGroup.js` (lower camelCase secara lalai diklasifikasikan ke `cat_js`)

### `check`

Melaksanakan secara bersepadu semakan unit gaya, penjaga spesifikasi statik repositori, pengesahan pautan lembut `ext/webc` (jika wujud, mengikut direktori ibu `../webc/ui`) dan `knip`. Keluar dengan kod status bukan sifar apabila berlaku pengecualian.

### `dev [comp]`

Mulakan pelayan pembangunan untuk penyahpepijatan terpencil komponen tunggal atau tapak paparan.

- `[comp]`: Nama komponen pilihan; jika ditinggalkan, mulakan perkhidmatan paparan keseluruhan tapak
- `--ui-dir`: Direktori akar pustaka komponen, lalai `ui`
- `--site-dir`: Direktori kod sumber tapak paparan, lalai `site`
- `--conf, -c`：Laluan fail konfigurasi tapak, secara lalai membaca `<site-dir>/site.nt`
- `--from`: Kod bahasa sumber, lalai `zh`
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

### `add [comp..]`

Secara automatik mengklon atau melakukan tarikan laju repositori `webc` dalam direktori induk projek hos (lalai `../webc`), kemudian mengimbas sumber kod projek dan pandangan terbina dalam yang didayakan melalui `site.nt`, sebelum memautkan lembut komponen yang diperlukan beserta ketergantungan transitifnya ke `ext/webc` menggunakan laluan relatif. Jika terdapat perubahan belum dikemukakan dalam ruang kerja atau dalam keadaan luar talian, salinan setempat dikekalkan dan penyegerakan pautan lembut diteruskan.

- `[comp..]`: Parameter kedudukan boleh pilihan; jika diabaikan, rujukan projek akan dikimbas secara automatik, dan jika dinyatakan, pautan lembut akan dibina mengikut komponen yang diberikan beserta ketergantungan transitifnya
- `--ext, --out`: Direktori komponen luaran sasaran, lalai `ext/webc`
- `--from`: Nyatakan secara terus direktori `ui` setempat, langkau `git clone` dan `git pull`
- `--repo`: Alamat repositori Git yang digunakan untuk mengklon `webc`, lalai `https://atomgit.com/anydb/webc.git`
- `--site-dir`: Direktori konfigurasi laman dan titik masuk untuk mengimbas pandangan terbina dalam yang didayakan, lalai `site`
- `--pull` / `--no-pull`: Adakah `git pull` dilaksanakan apabila repositori `webc` sedia ada dalam direktori induk, lalai `true`
- `--list`: Senaraikan komponen yang telah dipautkan lembut beserta statusnya
- `--check`: Semak sama ada terdapat pautan lembut terputus, ralat atau percanggahan; tamat dengan kod status bukan sifar jika ada pengecualian
- `--prune`: Bersihkan pautan lembut yang tidak lagi dirujuk oleh sumber kod projek atau ketergantungan transitif

Komponen yang menggunakan pelbagai bahasa akan bergantung pada import relatif `$i18n/_.js`. `webc dl` akan mengompil titik masuk komponen, modul JS pembantu yang dirujuk oleh titik masuk, dan makro `$i18n` dalam `default.js`. `webc add` akan menyambungkan modul tersebut beserta ketergantungan transitifnya secara automatik; gunakan `webc add '$i18n'` untuk penyambungan berasingan, dan selepas disiarkan ke CDN, ia setara dengan `$i18n.js`.

### `site [mode]`

Pilih mod binaan menggunakan `webc site app`, `webc site page` atau `webc site s3`. Jika tiada mod dinyatakan, `page` akan dibina. Dalam repositori, `bun site` boleh digunakan sebagai ganti `webc site`.

```text
dist/site/
  app/
    index.html
    app.js
  page/
    index.html
    zh/doc/dev.html
    zh/doc/dev.md
    llms.txt
    zh/llms.txt
    sitemap.xml
    zh/sitemap.xml.gz
    a/<hash>.js
    a/<hash>.css
    a/<hash>.json
    c/Copy.js
```

- `app` sesuai untuk WebView mudah alih. Titik masuk menggunakan laluan dalam format `#/zh/doc/dev`. Data halaman, demonstrasi, entri dan kebergantungan kod digabungkan ke dalam satu fail JS. Gaya disematkan dalam pakej, menggunakan fon sistem. Antara muka perniagaan masih disediakan oleh aplikasi.
- `page` menaruh keseluruhan `page/` ke direktori akar laman. Pelayan perlu memetakan `/zh/doc/dev` ke `/zh/doc/dev.html`. Pelayaran dalam laman akan memuat JSON mengikut keperluan. Kekalkan 404, RSS, peta laman, ikon dan pakej komponen `/c/`.
- `s3` hanya dibina dalam memori. Domain sumber menyediakan sumber berhash dan isi kandungan `<hash>.md`, manakala tapak utama menyediakan halaman web, indeks, dan peta tapak. Domain sumber perlu membenarkan pembacaan rentas domain oleh tapak utama. Halaman utama menggunakan `index.html`, halaman lain menggunakan kekunci objek seperti `zh` dan `zh/doc/dev` secara langsung. Pautan lama `/zh/` mengalihkan ke `/zh` dengan 301, dan mengekalkan parameter pertanyaan.

Kedua-dua mod dalam talian akan menerbitkan [llms.txt](https://llmstxt.org/) dan `sitemap.xml` di direktori akar tapak. Model memilih bahasa daripada `/llms.txt`, kemudian mencari teksMarkdown yang sepadan di `/zh/llms.txt`. Enjin carian hanya perlu menghantar `/sitemap.xml`, yang akan menyenaraikan potongan gzip bagi setiap bahasa. Alamat teks `page` berbentuk `/zh/doc/dev.md`, manakala alamat teks `s3` terdiri daripada `s3.prefix` dan nama fail. Sila pastikan teks boleh dibaca secara awam.

Tuliskan tetapan penerbitan ke `site/site.nt`, di mana `url` digunakan untuk menghasilkan alamat standard dan pautan mutlak dalam indeks.

```nt
url: https://webc.site
out: dist/site
from: zh

lang:
  default: en
  order:
    - en
    - zh

preview:
  host: 127.0.0.1
  port: 4173

page:
  prefix: /a/

s3:
  prefix: https://assets.example.org/
  extensionless: true
```

- `out` menentukan direktori akar output untuk `page` dan `app`. `from` menentukan bahasa sumber yang digunakan semasa mengimbas halaman dan menterjemah.
- `lang.default` ialah bahasa yang digunakan apabila bahasa pelawat tidak sepadan, lalai `en`, mesti merupakan bahasa yang disokong oleh laman web; `lang.order` menetapkan urutan keutamaan menu bahasa.
- Apabila terjemahan halaman yang telah diterbitkan hilang, kosong, atau ditandakan sebagai draf, pembina akan senaraikan semua item yang hilang sekali gus dan mengekalkan direktori terbitan sebelumnya.
- `page.prefix` menentukan laluan sumber, dengan lalai `/a/`. Jika ditukar kepada `/static/`, sumber juga akan ditulis ke `page/static/`.
- Isi `s3.prefix` dengan domain sumber berasingan dan laluan. Gantikan domain contoh sebelum penerbitan. Tetapkan `s3.extensionless` kepada `false` untuk mengekalkan sambungan asal pelbagai jenis fail.
- `page` boleh menetapkan `cdn_out` untuk menentukan direktori output sumber berasingan. Direktori output diselesaikan secara relatif kepada direktori kerja dan akan dibersihkan semasa pembinaan; sila gunakan direktori khusus.
- Dengan menetapkan `tran: true` di peringkat teratas, terjemahan tambahan boleh dijalankan sebelum pembinaan tempatan. Mod S3 hanya membaca terjemahan sedia ada.

`publish.js` dan `site.nt` berada dalam direktori yang sama dan dimuat semasa pembinaan. Contoh di bawah membolehkan Page membungkus dependensi serta membolehkan S3 memuatkan versi tertentu `lang` daripada jsDelivr. Jika Page turut menggunakan pemetaan yang sama, tambahkan `page: { importmap }` dalam objek eksport.

```js
const importmap = {
  '@i18n.site/lang/': 'https://cdn.jsdelivr.net/npm/@i18n.site/lang@0.3.0/'
}

export default {
  s3: { importmap }
}
```

- Kunci dalam `importmap` boleh memadankan modul secara tepat, atau menggunakan awalan pakej yang diakhiri dengan `/` untuk memadankan sublaluan. Nilai pemetaan awalan juga mesti diakhiri dengan `/`. Jika pemetaan tidak dinyatakan, kebergantungan setempat akan dibungkus. App sentiasa membungkus kebergantungan.
- Di dalam `publish.js`, konfigurkan `s3.publish(assets, pages)`. Pembina mengumpul senarai lengkap dalam memori, kemudian menunggu callback penerbitan selesai. Kedua-dua set objek menggunakan laluan sebagai kunci dan `[Buffer, MIME 类型]` sebagai nilai. Jika callback tidak dikonfigurkan, ia hanya membina.
- S3 menjana dan mampatkan HTML mengikut bahasa. Halaman memuatkan gaya, peta import, dan skrip perniagaan melalui `/B.js` yang tetap. Pautan pelbagai bahasa ditulis ke dalam peta laman web.
- Semasa penerbitan, tetapkan `Content-Type` mengikut jenis objek. Muat naik aset ber-hash dahulu. Pada penyepaduan pertama, tulis `B.js` dahulu, kemudian tulis halaman biasa dan halaman utama. Penerbitan seterusnya menukar `B.js` selepas halaman utama. Tetapkan `Cache-Control: no-store` untuk `/B.js`, dan pastikan CDN serta service worker melangkau cache.
- `webc site s3 --preview` menyediakan halaman dan sumber statik secara terus dari memori, sambil melangkau callback penerbitan. Kecuali laluan akar, alamat yang berakhir dengan cermin tunggal akan dihantar semula ke alamat tanpa cermin tunggal menggunakan 301, dengan parameter kueri dipelihara.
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
- `cmd/dev.js`: `dev({ comp, cwd, ui_dir, site_dir, conf, from_lang, cache_dir, port, host })`, secara lalai `comp` kosong, `port` ialah `3000`, `host` ialah `127.0.0.1`. Mengembalikan `{ web, url }`, mod laman penuh juga termasuk `conf` yang telah dinormalisasi.
- `cmd/dl.js`: `dl({ ui_dir, cwd, from_lang, out, tran })`, secara lalai outputnya ialah `dist/dl`, dan ia mengembalikan `{ out_dir, comp_li, manifest }`.
- `cmd/pub.js`: `pub({ dl_dir, cwd, out, name, version })`, secara lalai ia membaca `dist/dl` dan menghasilkan output ke `dist/pub`. Nama pakej ialah `@webc.site/ui`, dan ia mengembalikan `{ out_dir, name, version, comp_li }`.
- `cmd/add.js`: `add(name_li = [], { cwd, ext, from, repo, site_dir, pull, spawnFn })`, mengklon atau menarik repositori `webc` direktori induk dan memautkan lembut komponen beserta ketergantungan transitif mengikut laluan relatif, mengembalikan `{ created, skipped, repo, action }`; turut dieksport `addCheck(cwd, ext_dir, from)`, `addPrune(cwd, ext_dir, from, site_dir)` serta pemalar status `ST_OK`, `ST_WRONG`, `ST_REAL`, `ST_BROKEN`.
- `cmd/i18n.js`: `i18n({ dir_li, cwd, from_lang, mode, suffix, out, s3, tran, api, to_li, include_demo })`, secara lalai ia mengimbas `['ui']`, menggunakan mod `prod`, dan menghasilkan output ke `dist/i18n`. Ia mengembalikan `{ manifest, lang_map, asset_li, diag_li }`.
- `cmd/tran.js`: `tran({ cwd, conf, dir_li, from_lang, to_li, api, api_conf, jobs, theirs, clear, check, plain, quiet, retry, on_progress })`. Apabila `clear` bernilai benar, ia mengembalikan `{ cleared }`; jika tidak, ia mengembalikan hasil terjemahan SDK. `on_progress(ev)` menerima peristiwa kemajuan, dengan medan peristiwa termasuk `kind`, `done`, `total`, `hit`, `fail`, `out`, dan `msg`. Modul ini juga mengeksport `progressRender(plain, out)`, yang mengembalikan fungsi balik paparan kemajuan.
- `cmd/site.js`: `site(cwd)` mengembalikan tugasan pembinaan tapak yang telah dikonfigurasikan dengan fungsi balik terjemahan dan fungsi balik penerbitan komponen. Ia boleh disambung secara berantai dan kemudian dipanggil dengan `build()`.

Nilai lalai pilihan dipusatkan dalam `@webc.site/cli/const.js`, termasuk `DEFAULT_UI_DIR`, `DEFAULT_SITE_DIR`, `DEFAULT_EXT_DIR`, `DEFAULT_FROM`, `DEFAULT_OUT`, `DEFAULT_DL_OUT`, `DEFAULT_PUB_OUT`, `DEFAULT_PKG`, `DEFAULT_WEBC_REPO`, `DEFAULT_SUFFIX` dan `DEFAULT_RETRY`.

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
