# @webc.site/cli

Alatan baris perintah `webc`, bertanggungjawab penjanaan skeleta komponen, pengujian muat semula dinamik, pembinaan komponen Web berdikari dua-langkah, penyegerakan komponen berasaskan Git dan pautan lembut laluan relatif, pengkompailan terjemahan pelbagai bahasa serta pembinaan laman paparan statik.

Skrip pembina menggunakan antara muka tapak melalui `@webc.site/site`. Konfigurasi semakan projek diimport dari `@webc.site/cli/knip.js`.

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
# Langkah pertama: kompa ui/ kepada komponen boleh muat turun yang boleh dibaca, guna laluan relatif, dan simpan kebergantungan luaran yang diperlukan (dist/dl)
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

# Bina dan pratinjau tapak statik
webc site --preview
```

## Parameter baris perintah

### Cipta tapak

```sh
webc init demo --pages home,doc,blog,about
cd demo
bun install
bun run add
bun run check
bun run build
```

Guna `--local /path/to/webc` untuk hubungkait pakej utiliti tempatan. Komponen disambungkan secara lembut dari kod sumber yang sama; dalam mod luar talian, jalankan `bun run add --no-pull`. Jika perlukan senarai komponen dan halaman perincian, tambah `ui` dalam `--pages`. Komponen baharu secara lalai adalah draf; boleh nyahpepijat terlebih dahulu dengan `webc dev Alert`.

### `new <name>`

Huruf pertama menentukan jenis scaffold. Direktori sedia ada tidak akan ditindih.

- `webc new motionCurve` menggunakan penamaan camel case kecil, menjana titik masuk skrip tulen `_.js` dan `i18n/<from>/README.md` yang ditunda penerbitannya.
- `webc new Alert` menggunakan penamaan camel case besar, menjana titik masuk komponen, gaya, dokumen keterangan, entri kamus komponen dan demonstrasi berasingan.

- `<name>`: Parameter kedudukan wajib, nama komponen
- `--ui-dir`: Direktori akar pustaka komponen, lalai `ui`
- `--from`：bahasa sumber, secara lalai mengikuti nilai `from` laman, jika tidak dikonfigurasi gunakan `zh`
- `--cat`: Nama kategori yang ditulis ke `site/compGroup.js`. Secara lalai, alat camelCase kecil dikumpulkan ke dalam `cat_js`, dan komponen PascalCase dikumpulkan ke dalam `cat_ui`. Penyesuai `.api` mengikut komponen dengan nama yang sama.

### `check`

`webc check` dan cangkuk commit berkongsi unit gaya, standard kod, kebergantungan komponen, pautan lembut dan semakan Knip. Tapak pameran komponen akan menyemak sama ada komponen awam dan demonya bergantung pada draf. Semasa mencipta dan menyemak komponen, kedua-duanya membaca tatasusunan `GROUP_LI` dalam `site/compGroup.js`; nama dalam komen tidak dikira sebagai pendaftaran.

- `import-cycle` menyenaraikan gelung tertutup yang terbentuk daripada import statik dan eksport semula. Import dinamik, panggilan `require` dan sumber yang dibaca mengikut teks asal atau alamat tidak terlibat dalam penilaian.
- `import-layer` menunjukkan rujukan merentasi lapisan. Komponen tidak boleh merujuk tapak, bahagian belakang atau alat binaan; tapak tidak boleh merujuk bahagian belakang secara langsung; pakej alat tidak boleh merujuk projek tapak atau bahagian belakang. Import dinamik juga mematuhi sempadan ini.

`knip.config.js` di direktori akar projek mengimport konfigurasi bersama daripada `@webc.site/cli/knip.js`. `siteKnip(import.meta.dirname)` mendaftarkan titik masuk pembinaan yang benar-benar wujud serta paparan yang diaktifkan melalui laluan. Knip mengesan ujian melalui `bun test` dalam `package.json`. Komponen dan titik masuk demonstrasi hanya disenaraikan sebagai modul bebas selepas paparan komponen diaktifkan. Fungsi utiliti masih perlukan pemanggil sebenar。

### `dev [comp]`

Mula pelayan pengembangan untuk nyahpepijat terasing komponen tunggal atau tapak papar. Jika `--from` tidak diberi, bahasa sumber tapak dikekalkan; pustaka komponen berasingan secara lalai menggunakan `zh`.

- `[comp]`: Nama komponen pilihan; jika ditinggalkan, mulakan perkhidmatan paparan keseluruhan tapak
- `--ui-dir`: Direktori akar pustaka komponen, lalai `ui`
- `--site-dir`: Direktori kod sumber tapak paparan, lalai `site`
- `--conf, -c`：Laluan fail konfigurasi tapak, secara lalai membaca `<site-dir>/site.nt`
- `--from`：bahasa sumber, secara lalai mengikuti nilai `from` laman, jika tidak dikonfigurasi gunakan `zh`
- `--port`：Port penyahpepijatan Web, lalai `3000`
- `--host`: Alamat hos yang didengar, lalai `127.0.0.1`

### `dl`

Tentukan status penerbitan mengikut `i18n/<from>/README.md` bahasa sumber. Komponen dengan `publish: false` tidak dimasukkan ke dalam pakej muat turun. Apabila komponen awam bergantung secara langsung atau tidak langsung kepada draf, perintah akan melaporkan ralat dan menyenaraikan rantaian ketergantungan sebelum membersihkan direktori keluaran.

Kompilkan komponen boleh diterbitkan kepada direktori ESM berdikari yang boleh dibaca dan mengekalkan ketergantungan luaran yang diperlukan (`<Comp>/_.js`, `<Comp>/_.css`, `<Comp>/i18n/<lang>.js`, runtime bersama `_/` dan `manifest.json`).

- `--ui-dir`: Direktori akar pustaka komponen, lalai `ui`
- `--from`：bahasa sumber, secara lalai mengikuti nilai `from` laman, jika tidak dikonfigurasi gunakan `zh`
- `--out`: Direktori output, lalai `dist/dl`
- `--tran`: Laksanakan terjemahan tambahan `tran` sebelum binaan, lalai `false`

### `pub`

Baca pakej muat turun mengikut nama fail dan ringkasan dalam `dl/manifest.json`, abaikan fail di luar senarai. Berhenti jika fail hilang, laluan tidak sah, atau ringkasan tidak sepadan. Jana pakej penerbitan dua lapis dengan direktori akar mengandungi `<Comp>.js` mampat (CSS sebaris, pecahan deduplikasi `svg/<hash>.js`, direktori komponen tunggal `i18n/<Comp>/<lang>.js`) serta subdirektori `dl/`.

- `--dl`: Direktori hasil binaan langkah pertama, lalai `dist/dl`
- `--out`: Direktori output pakej penerbitan, lalai `dist/pub`
- `--name`: Nama pakej dalam `package.json` yang dijana, lalai `@webc.site/ui`
- `--ver`: Tentukan nombor versi pakej; jika ditinggalkan, baca `package.json` direktori kerja semasa atau kembali kepada `0.1.0`

### `add [comp..]`

Secara automatik klon atau tarik laju repositori `webc`（lalai `../webc`） dalam direktori ibu projek tuan rumah, imbas kod sumber projek, gaya yang dikonfigurasi dan paparan terbina dalam yang diaktifkan, lalu hubungkan secara lembut komponen yang diperlukan beserta ketergantungan transitifnya menggunakan laluan relatif ke direktori `ext` dalam `site.nt`. Gunakan set titik masuk yang sama semasa membersihkan pautan lembut. Langkau tarik jika kawasan kerja mempunyai perubahan yang belum dikemukakan. Gagal tarik akan memaparkan ralat; boleh guna `--no-pull` untuk secara tegas memilih salinan setempat。

- `[comp..]`: Parameter kedudukan boleh pilihan; jika diabaikan, rujukan projek akan dikimbas secara automatik, dan jika dinyatakan, pautan lembut akan dibina mengikut komponen yang diberikan beserta ketergantungan transitifnya
- `--ext, --out`：direktori sasaran, menimpa `ext` laman, jika tidak dikonfigurasi gunakan `ext/webc`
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
- `page` mengesahkan seluruh `page/` ke direktori akar laman. Pelayan perlu memetakan `/zh/doc/dev` kepada `/zh/doc/dev.html`. Peloncatan dalam laman memuat JSON secara bersyarat. Kekalkan 404, RSS, peta laman dan ikon. Jana `/c/` pakej komponen hanya apabila papar komponen didayakan dan komponen boleh diterbitkan wujud.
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
- `page` boleh menetapkan `cdn_out` untuk menyebut direktori keluaran sumber khusus. Direktori keluaran ditafsir secara relatif kepada direktori kerja. Sila gunakan direktori khusus; ia akan digantikan sepenuhnya setelah pembinaan berjaya.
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

Pembinaan rasmi menapis komponen setempat dan luaran berdasarkan penerangan bahasa sumber; semasa imbasan direktori akar projek, draf turut dikecualikan. Menyebutkan direktori draf secara tegas akan menghasilkan ralat. Kamus pembangunan boleh mengandungi draf tetapi tidak boleh dimuat naik. Perintah memaparkan pemetaan antara bahasa dan nama fail。

- `--dir`: Tatasusunan direktori untuk diimbas, lalai `['ui']`
- `--from`：bahasa sumber, secara lalai mengikuti nilai `from` laman, jika tidak dikonfigurasi gunakan `zh`
- `--mode`：mod kompilasi, menyokong `prod`, `comp` dan `dev`, lalai `prod`
- `--suffix`: Akhiran nama fail pakej pengeluaran; tetapkan kepada rentetan kosong untuk mengeluarkan nama hash tulen, lalai `.js`
- `--out`：Direktori keluaran tempatan, lalai `.cache/i18n` dalam mod pembangunan, lalai `dist/i18n` dalam mod lain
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
