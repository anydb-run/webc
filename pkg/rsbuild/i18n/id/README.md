# @webc.site/rsbuild

Set plugin [Rsbuild](https://rsbuild.dev/) dan middleware server pengembangan untuk menyatukan build dua sisi Web dan [Lynx](https://lynxjs.org/).

Bertugas mem-mount kompilasi Stylus dan pemeriksaan batasan gaya antarkomponen, mengubah makro `$i18n` secara real-time, menyediakan antarmuka permintaan paket bahasa dan hot-reload saat perubahan file selama pengembangan, serta antarmuka indeks sumber daya untuk situs demonstrasi komponen.

## Penggunaan

Demo berasal dari [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js):

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { lanIpFind, pluginLynxReload } from '@webc.site/rsbuild/lynxReload.js'
import { pluginSite } from '@webc.site/rsbuild/site.js'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Membuat konfigurasi Rsbuild Web dengan middleware pengembangan situs demonstrasi
const web_conf = await rsbuildConf({
    target: 'web',
    entry: { main: './site/_.js' },
    is_prod: false,
    extra_plugins: [pluginSite({ ui_dir: 'ui' })]
  }),
  // Membuat konfigurasi Rsbuild Lynx dengan saluran pemuatan ulang SSE
  lynx_conf = await rsbuildConf({
    target: 'lynx',
    entry: { main: './ui/Copy/demo/_.js' },
    is_prod: false,
    extra_plugins: [pluginLynxReload()]
  })

// Memvalidasi aturan gaya komponen (melarang @import antarkomponen di _.styl)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
console.log('lynx env:', Object.keys(lynx_conf.environments))
console.log('lan ip:', lanIpFind() || 'none')
```

## Antarmuka

### rsbuildConf

`await rsbuildConf(opts)` menghasilkan objek konfigurasi Rsbuild lengkap:

- Opsi umum: `cwd`, `target` (`'web'` atau `'lynx'`), `entry`, `out_dir` (default `'dist'`), `from_lang`, `is_prod`, `manifest`, `define`, `extra_plugins`, `extra_alias`
- Opsi khusus Web: `html_template`, `dist_root`, `asset_prefix`, `clean_dist`
- Saat `target: 'lynx'` dipilih, memuat [@lynx-js/rsbuild-plugin](https://www.npmjs.com/package/@lynx-js/rsbuild-plugin), secara otomatis mengarahkan ulang `@webc.site/web`, `clip.js`, dan `scroll.js` ke implementasi terkait di [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) serta mengonfigurasi strategi pemecahan paket `all-in-one`

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest })` dan jalur aliran peristiwa permanen `I18N_WATCH_PATH` (`'/_i18n_watch'`) diekspor dari entri default:

- Menjalankan `stylCheck` sebelum mengubah `.styl`
- Saat mengubah modul `.js` yang berisi `$i18n`, mencari ke atas untuk menemukan `i18n/<from_lang>/_.nt` komponen dan memanggil `i18nTransform`
- Server pengembangan menyertakan antarmuka kompilasi sesuai permintaan `/_i18n/<comp_key>/<lang>.js` dan penekanan SSE untuk pemantauan file `.nt`

### stylCheck dan stylCompile

Impor dari `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`: Memeriksa apakah semua file yang berakhiran `/_.styl` mengandung aturan `@import`. Jika ditemukan referensi antarkomponen, lempar kesalahan terstruktur dan beri petunjuk untuk mengimpornya di `_.js`
- `stylCompile(code, file_path, compress = false)`: Pertama menjalankan `stylCheck`, lalu mengompilasi menjadi string CSS murni menggunakan [Stylus](https://stylus-lang.com/)

### pluginLynxReload dan lanIpFind

Impor dari `@webc.site/rsbuild/lynxReload.js`:

- `pluginLynxReload()`: Mendaftarkan titik akhir SSE `RELOAD_PATH` (`'/_webc_reload'`). Setiap kali kompilasi inkremental Lynx selesai tanpa kesalahan, mengirimkan `data: reload` ke klien host
- `lanIpFind()`: Mengembalikan alamat IPv4 jaringan lokal pertama yang bukan loopback di mesin ini, untuk digunakan perangkat seluler memindai kode QR atau memasukkan alamat debug

### Alat dan plugin situs demonstrasi

Impor dari `@webc.site/rsbuild/site.js`:

- `pluginSite({ cwd, ui_dir, from_lang })`: Dalam mode pengembangan situs demonstrasi, mencegat `/ls/<lang>.json` dan `/doc/<Comp>/<lang>.md` untuk mengembalikan daftar komponen dan dokumentasi secara dinamis
- Eksport bantuan: `DEFAULT_SITE`, `siteCompScan`, `siteLangScan`, `docRead`, `briefFromMd`, `lsBuild`, `catalogCodeGen`
