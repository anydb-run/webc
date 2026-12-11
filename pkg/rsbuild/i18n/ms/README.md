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

`rsbuildConf(opts)` menjana objek konfigurasi Rsbuild yang lengkap:

- Pilihan umum: `cwd`, `entry`, `out_dir` (lalai `'dist'`), `from_lang`, `is_prod`, `manifest`, `demo_manifest`, `define`, `extra_plugins`, `extra_alias`
- Pilihan output dan halaman: `html_template`, `asset_prefix`, `clean_dist`, `disable_html`, `emit_manifest`

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest })` serta laluan aliran peristiwa `I18N_WATCH_PATH` (`'/_i18n_watch'`) dan fungsi bantuan `compDirFind`, `devLangLoad` dieksport daripada titik masuk lalai:

- Jalankan `stylCheck` sebelum menukar `.styl`
- Apabila menukarkan modul `.js` yang mengandungi `$i18n`, cari fail `i18n/<from_lang>/_.nt` terdekat ke atas (dan potong secara automatik pada sempadan direktori `demo/` untuk mengelakkan fail demonstrasi menggunakan istilah asal komponen secara silap merentas sempadan)
- Dalam mod pengeluaran, istilah pakej utama dikompil melalui `manifest` kepada `i18nReg`, manakala pakej demonstrasi dikompil melalui `demo_manifest` kepada `i18nComp`; pelayan pembangunan membina dalam antara muka kompilasi atas permintaan `/_i18n/<comp_key>/<lang>.js` dan penghantaran SSE pemantauan fail `.nt`

### boot dan runtimeMapBuild

Import daripada `@webc.site/rsbuild/boot.js`:

- `runtimeMapBuild()`：Menganalisis laluan sebenar `@webc.site/i18n` dan penyuntik CSS terbina dalam, kemudian mengembalikan `alias` Rsbuild dan `dl_map` untuk pembinaan `dl` secara serentak
- `i18nBootCode(opts)`: Jana kod pemulaan pemantauan pembangunan `langConf` dan `/_i18n_watch` yang dikongsi

### stylCheck dan stylCompile

Import daripada `@webc.site/rsbuild/stylCheck.js`：

- `stylCheck(code, file_path)`: Periksa sama ada semua fail yang berakhir dengan `/_.styl` mengandungi peraturan `@import`; jika rujukan rentas komponen ditemui, lontarkan ralat berstruktur dan tunjukkan untuk import dalam `_.js`
- `stylCompile(code, file_path, compress = false)`: Jalankan `stylCheck` terlebih dahulu, kemudian kompil kepada rentetan CSS tulen menggunakan [Stylus](https://stylus-lang.com/)
