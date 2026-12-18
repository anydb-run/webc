# @webc.site/rsbuild

Pemalam kompilasi [Rsbuild](https://rsbuild.dev/) untuk webc, penyemak gaya dan penjana pemulaan awam.

Bertanggungjawab mengintegrasikan kompilasi Stylus dan pemeriksaan kekangan gaya antara komponen, mengubah suai makro `$i18n` mengikut sempadan komponen/demonstrasi, menyediakan pakej bahasa atas permintaan dan antara muka penyegaran panas SSE semasa pembangunan, serta menjana pemetaan laluan masa jalan dan kod pemulaan.

## Penggunaan

Demo daripada [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js)：

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Jana konfigurasi dengan pemalam kompilasi WebC Stylus dan $i18n
const web_conf = rsbuildConf({
  entry: { index: './ui/Copy/demo/_.js' },
  is_prod: false
})

// Sahkan peraturan gaya komponen (larang @import rentas komponen dalam _.styl)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
```

## Antara muka

### rsbuildConf

`rsbuildConf(opts = {})` menjana objek konfigurasi Rsbuild yang lengkap:

- `cwd`: direktori akar projek, lalai `process.cwd()`。
- `entry`: objek titik masuk Rsbuild, contohnya `{ index: './ui/Demo/demo/_.js' }`。
- `out_dir`: direktori output, relatif kepada `cwd`, lalai `'dist'`。
- `html_template`: laluan templat halaman, hanya berkuat kuasa apabila pemalam HTML tidak dilumpuhkan。
- `asset_prefix`: awalan alamat aset, nilai lalai Rsbuild digunakan jika ditinggalkan。
- `clean_dist`: sama ada membersihkan direktori output sebelum binaan, lalai diaktifkan dalam mod pengeluaran。
- `flat_hash`: apabila ditetapkan kepada `true`, aset akan diratakan ke direktori root output, menggunakan hash kandungan 12 digit dan akhiran yang ditentukan oleh `flat_ext_li`. Mod ini digunakan untuk pratonton demonstrasi dan pembinaan tapak。
- `single_bundle`: apabila ditetapkan kepada `true`, blok kod asinkron dan gaya terbenam dilumpuhkan, manakala aset seperti imej ditukar kepada Data URL untuk menjana satu pakej luar talian tunggal。
- `imports`: pemetaan kebergantungan luaran, kunci ialah nama modul atau awalan yang diakhiri dengan `/`, dan import yang sepadan dikekalkan sebagai import luaran ESM asli。
- `flat_ext_li`: senarai akhiran `[js, css, font, svg, png]` dalam mod `flat_hash`, lalai `['.js', '.css', '.woff2', '.svg', '.png']`。
- `from_lang`: bahasa sumber, lalai `zh`。
- `is_prod`: sama ada mengaktifkan mod pengeluaran, lalai `false`. Apabila diaktifkan, ia menetapkan `mode: 'production'` dan menghantarnya kepada pemalam。
- `manifest` dan `demo_manifest`: senarai pakej bahasa untuk mod pengeluaran, digunakan untuk menjana `i18nReg` dan `i18nDemo`。
- `define`: jadual penggantian pemalar semasa kompilasi。
- `disable_html`: apabila ditetapkan kepada `true`, pemalam HTML dilumpuhkan。
- `emit_manifest`: apabila ditetapkan kepada `true`, fail manifes Rsbuild dijana。
- `onI18n`: fungsi balik kemas kini kamus `onI18n(comp_key)`, jika ditinggalkan, penyegaran disiarkan melalui SSE。
- `extra_plugins`: senarai pemalam Rsbuild yang ditambah selepas pemalam WebC。
- `extra_alias`: alias laluan yang ditambah selepas alias masa jalan dan boleh mengatasi pemetaan terbina dalam。

Konfigurasi ini sentiasa menggunakan persekitaran `web`; semasa memantau, direktori `.git`, `node_modules` dan `i18n` pada sebarang peringkat akan diabaikan。

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest, onI18n })` dieksport daripada titik masuk lalai; semua medan boleh ditinggalkan, dengan `cwd` lalai `process.cwd()`, `from_lang` lalai `zh`, `is_prod` lalai `false`, dan manifes lalai sebagai objek kosong。

Awalan permintaan pembangunan `DEV_I18N_PREFIX` dan laluan aliran peristiwa `I18N_WATCH_PATH` dieksport daripada `@webc.site/rsbuild/const.js`, masing-masing ialah `/_i18n/` dan `/_i18n_watch`. Tingkah laku pemalam termasuk:

- Sebelum menukar `.styl`, `stylCheck` dilaksanakan, kemudian ia dikompil melalui `@1-/stylus`。
- Templat `.pug` dikompil kepada modul kemas kini DOM bahagian pelayar。
- Melalui `i18nFile` daripada `@webc.site/compile`, modul yang mengimport makro `$i18n` ditukar; fail `i18n/<from_lang>/_.nt` terdekat dicari ke atas dan dipotong secara automatik pada sempadan direktori `demo/` untuk mengelakkan fail demonstrasi menggunakan istilah komponen asal secara tidak sengaja merentasi sempadan。
- Dalam mod pengeluaran, istilah pakej utama dikompil kepada `i18nReg` melalui `manifest`, manakala istilah pakej demonstrasi dikompil kepada `i18nDemo` melalui `demo_manifest`。
- Pelayan pembangunan menyediakan antara muka kompilasi atas permintaan `/_i18n/<comp_key>/<lang>.js` dan penstriman SSE `/_i18n_watch`. Selepas memantau perubahan fail `.nt`, `onI18n(comp_key)` dipanggil; jika ditinggalkan, siaran dibuat kepada klien SSE。

### boot dan runtimeMapBuild

Import daripada `@webc.site/rsbuild/boot.js`:

- `runtimeMapBuild()`: menghurai laluan sebenar `@webc.site/rsbuild/css.js` dan `@webc.site/pugc/rt.js`, lalu mengembalikan `{ alias, dl_map }`. `alias` digunakan oleh Rsbuild untuk menghurai import masa jalan, manakala `dl_map` memetakan nama modul kepada `[nama fail muat turun, laluan mutlak]`。
- `i18nBootCode(opts)`: menjana rentetan kod permulaan bahasa. `opts` menyokong medan berikut:
  - `ui_root`: direktori komponen, digunakan untuk mencari `ui/$i18n/_.js`。
  - `lang_li`: senarai bahasa yang tersedia。
  - `from_lang`: bahasa sumber, lalai rentetan kosong。
  - `lang_expr`: rentetan ungkapan yang dihantar sebagai bahasa awal, jika ditinggalkan, masa jalan akan mengesannya。
  - `lang_hash_li`: senarai hash pakej bahasa untuk seluruh tapak; jika dihantar, `setPacks(lang_base, lang_hash_li)` akan dijana。
  - `lang_base`: awalan pakej bahasa, lalai `'/'`。
  - `dev_watch`: apabila ditetapkan kepada `true`, `devWatch` diimport daripada `$i18n/dev.js` dan disambungkan kepada aliran peristiwa kemas kini panas。

### stylCheck dan stylCompile

Import daripada `@webc.site/rsbuild/stylCheck.js`：

- `stylCheck(code, file_path)`: memeriksa sama ada fail yang berakhir dengan `/_.styl` mengandungi peraturan `@import`; jika rujukan merentasi komponen ditemui, ralat berstruktur `[10, message]` dicetuskan dengan cadangan untuk mengimportnya dalam `_.js`。
- `stylCompile(code, file_path)`: melaksanakan `stylCheck` terlebih dahulu, kemudian mengkompil kepada rentetan CSS yang mengekalkan sarang asli melalui `@1-/stylus`. Titik masuk ini dikongsi untuk pratonton pembangunan, pembinaan tapak dan pengedaran komponen。

### Suntikan gaya dan aliran peristiwa

- `css(txt, root = globalThis.document)`：Diimport dari `@webc.site/rsbuild/css.js`. Suntikan teks gaya ke dalam dokumen atau Shadow Root yang ditetapkan, nyahduplikasi mengikut kontena, dan kembalikan `CSSStyleSheet`, elemen `<style>` yang disuntik; kembalikan `null` jika duplikat atau tidak sah.
- `cssLoad(url, doc = globalThis.document)`：Suntikan pautan helaian gaya yang merujuk kepada `url` ke dalam dokumen, nyahduplikasi mengikut alamat, dan kembalikan elemen `<link>` atau `null`.
- `sseHub()`：Diimport dari `@webc.site/rsbuild/sse.js`, mengembalikan `{ serve, broadcast, close }`. `serve(req, res)` mengambil alih respons SSE, `broadcast(data = 'reload')` menyiarkan mesej, dan `close()` menamatkan serta mengosongkan semua klien.
