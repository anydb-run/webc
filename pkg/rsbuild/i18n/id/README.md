# @webc.site/rsbuild

Plugin kompilasi [Rsbuild](https://rsbuild.dev/), pemeriksa gaya, dan generator inisialisasi publik untuk webc.

Bertanggung jawab memuat kompilasi Stylus dan pemeriksaan batasan gaya antarkomponen, mengubah makro `$i18n` sesuai batas komponen/demonstrasi, menyediakan paket bahasa sesuai permintaan selama pengembangan dan antarmuka penyegaran panas SSE, serta menghasilkan pemetaan jalur runtime dan kode inisialisasi.

## Penggunaan

Demo berasal dari [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js):

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Menghasilkan konfigurasi dengan plugin kompilasi WebC Stylus dan $i18n
const web_conf = rsbuildConf({
  entry: { index: './ui/Copy/demo/_.js' },
  is_prod: false
})

// Memvalidasi aturan gaya komponen (melarang @import antarkomponen di _.styl)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
```

## Antarmuka

### rsbuildConf

`rsbuildConf(opts)` menghasilkan objek konfigurasi Rsbuild yang lengkap:

- Opsi umum: `cwd`, `entry`, `out_dir` (default `'dist'`), `from_lang`, `is_prod`, `manifest`, `demo_manifest`, `define`, `extra_plugins`, `extra_alias`
- Opsi output dan halaman: `html_template`, `asset_prefix`, `clean_dist`, `disable_html`, `emit_manifest`

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest })` beserta jalur aliran peristiwa `I18N_WATCH_PATH` (`'/_i18n_watch'`) dan fungsi bantu `compDirFind`, `devLangLoad` diekspor dari entri default:

- Menjalankan `stylCheck` sebelum mengubah `.styl`
- Saat mengubah modul `.js` yang mengandung `$i18n`, cari ke atas hingga menemukan `i18n/<from_lang>/_.nt` terdekat (dan otomatis berhenti di batas direktori `demo/` untuk mencegah file demonstrasi menggunakan entri komponen inti secara keliru lintas batas)
- Dalam mode produksi, entri paket utama dikompilasi menjadi `i18nReg` melalui `manifest`, sedangkan paket demonstrasi dikompilasi menjadi `i18nComp` melalui `demo_manifest`; server pengembangan menyertakan antarmuka kompilasi sesuai permintaan `/_i18n/<comp_key>/<lang>.js` dan pengiriman SSE untuk pemantauan file `.nt`

### boot dan runtimeMapBuild

Impor dari `@webc.site/rsbuild/boot.js`:

- `runtimeMapBuild()`：Mengurai path aktual `@webc.site/i18n` dan penyuntik CSS bawaan, lalu secara sinkron mengembalikan `alias` Rsbuild serta `dl_map` untuk build `dl`
- `i18nBootCode(opts)`: Menghasilkan `langConf` bersama dan kode inisialisasi pemantauan pengembangan `/_i18n_watch`

### stylCheck dan stylCompile

Impor dari `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`: Memeriksa apakah semua file yang berakhiran `/_.styl` mengandung aturan `@import`. Jika ditemukan referensi antarkomponen, lempar kesalahan terstruktur dan beri petunjuk untuk mengimpornya di `_.js`
- `stylCompile(code, file_path, compress = false)`: Pertama menjalankan `stylCheck`, lalu mengompilasi menjadi string CSS murni menggunakan [Stylus](https://stylus-lang.com/)
