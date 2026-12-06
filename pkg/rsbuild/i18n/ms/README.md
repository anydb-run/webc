# @webc.site/rsbuild

Set plugin [Rsbuild](https://rsbuild.dev/) dan perantara pelayan pembangunan untuk pembinaan dwihujung Web dan [Lynx](https://lynxjs.org/).

Bertanggungjawab memasang kompilasi Stylus dan pemeriksaan kekangan gaya rentas komponen, mengubah suai makro `$i18n` secara masa nyata, menyediakan antara muka permintaan pek bahasa semasa pembangunan dan penyegaran panas perubahan fail, serta antara muka indeks sumber tapak paparan komponen.

## Penggunaan

Demo daripada [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js)：

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { lanIpFind, pluginLynxReload } from '@webc.site/rsbuild/lynxReload.js'
import { pluginSite } from '@webc.site/rsbuild/site.js'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Jana konfigurasi Rsbuild Web dengan perantara pembangunan tapak paparan
const web_conf = await rsbuildConf({
    target: 'web',
    entry: { main: './site/_.js' },
    is_prod: false,
    extra_plugins: [pluginSite({ ui_dir: 'ui' })]
  }),
  // Jana konfigurasi Rsbuild Lynx dengan saluran muat semula SSE
  lynx_conf = await rsbuildConf({
    target: 'lynx',
    entry: { main: './ui/Copy/demo/_.js' },
    is_prod: false,
    extra_plugins: [pluginLynxReload()]
  })

// Sahkan peraturan gaya komponen (larang @import rentas komponen dalam _.styl)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
console.log('lynx env:', Object.keys(lynx_conf.environments))
console.log('lan ip:', lanIpFind() || 'none')
```

## Antara muka

### rsbuildConf

`await rsbuildConf(opts)` menjana objek konfigurasi Rsbuild yang lengkap：

- Pilihan umum: `cwd`, `target` (`'web'` atau `'lynx'`), `entry`, `out_dir` (lalai `'dist'`), `from_lang`, `is_prod`, `manifest`, `define`, `extra_plugins`, `extra_alias`
- Pilihan khusus Web: `html_template`, `dist_root`, `asset_prefix`, `clean_dist`
- Apabila `target: 'lynx'` dipilih, muatkan [@lynx-js/rsbuild-plugin](https://www.npmjs.com/package/@lynx-js/rsbuild-plugin), alihkan `@webc.site/web`, `clip.js` dan `scroll.js` secara automatik kepada pelaksanaan sepadan dalam [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) serta konfigurasikan strategi pemecahan pakej `all-in-one`

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest })` dan laluan aliran peristiwa berterusan `I18N_WATCH_PATH` (`'/_i18n_watch'`) dieksportkan daripada titik masuk lalai：

- Jalankan `stylCheck` sebelum menukar `.styl`
- Apabila menukar modul `.js` yang mengandungi `$i18n`, cari ke atas komponen `i18n/<from_lang>/_.nt` dan panggil `i18nTransform`
- Pelayan pembangunan membina antara muka kompilasi atas permintaan `/_i18n/<comp_key>/<lang>.js` dan penstriman SSE pengawasan fail `.nt`

### stylCheck dan stylCompile

Import daripada `@webc.site/rsbuild/stylCheck.js`：

- `stylCheck(code, file_path)`: Periksa sama ada semua fail yang berakhir dengan `/_.styl` mengandungi peraturan `@import`; jika rujukan rentas komponen ditemui, lontarkan ralat berstruktur dan tunjukkan untuk import dalam `_.js`
- `stylCompile(code, file_path, compress = false)`: Jalankan `stylCheck` terlebih dahulu, kemudian kompil kepada rentetan CSS tulen menggunakan [Stylus](https://stylus-lang.com/)

### pluginLynxReload dan lanIpFind

Import daripada `@webc.site/rsbuild/lynxReload.js`：

- `pluginLynxReload()`: Daftar titik akhir SSE `RELOAD_PATH` (`'/_webc_reload'`); setiap kali kompilasi berperingkat Lynx selesai tanpa ralat, hantar `data: reload` kepada klien hos
- `lanIpFind()`: Pulangkan alamat IPv4 LAN bukan gelung pertama pada mesin ini, untuk peranti mudah alih mengimbas kod QR atau memasukkan alamat nyahpepijat

### Alat dan plugin tapak paparan

Import daripada `@webc.site/rsbuild/site.js`：

- `pluginSite({ cwd, ui_dir, from_lang })`: Dalam mod pembangunan tapak paparan, pintas `/ls/<lang>.json` dan `/doc/<Comp>/<lang>.md` untuk mengembalikan senarai komponen dan dokumentasi secara dinamik
- Eksport bantuan: `DEFAULT_SITE`, `siteCompScan`, `siteLangScan`, `docRead`, `briefFromMd`, `lsBuild`, `catalogCodeGen`
