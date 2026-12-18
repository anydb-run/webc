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

`rsbuildConf(opts = {})` menghasilkan objek konfigurasi Rsbuild yang lengkap:

- `cwd`: direktori root proyek, default `process.cwd()`.
- `entry`: objek entri Rsbuild, misalnya `{ index: './ui/Demo/demo/_.js' }`.
- `out_dir`: direktori output, relatif terhadap `cwd`, default `'dist'`.
- `html_template`: jalur templat halaman, hanya berlaku saat plugin HTML tidak dinonaktifkan.
- `asset_prefix`: awalan alamat aset, jika dihilangkan akan menggunakan nilai default Rsbuild.
- `clean_dist`: apakah direktori output akan dibersihkan sebelum build, default diaktifkan pada mode produksi.
- `flat_hash`: saat diatur ke `true`, aset akan disebar rata ke root direktori output, menggunakan hash konten 12 digit dan ekstensi yang ditentukan oleh `flat_ext_li`. Mode ini digunakan untuk pratinjau demo dan build situs.
- `single_bundle`: saat diatur ke `true`, chunk kode asinkron dan gaya inline akan dinonaktifkan, serta gambar dan aset lainnya dikonversi menjadi Data URL untuk menghasilkan satu paket offline tunggal.
- `imports`: pemetaan dependensi eksternal, kunci berupa nama modul atau awalan dengan `/` di akhir, impor yang cocok akan tetap dipertahankan sebagai impor eksternal ESM asli.
- `flat_ext_li`: daftar ekstensi `[js, css, font, svg, png]` dalam mode `flat_hash`, default `['.js', '.css', '.woff2', '.svg', '.png']`.
- `from_lang`: bahasa sumber, default `zh`.
- `is_prod`: apakah mode produksi diaktifkan, default `false`. Setelah diaktifkan, akan mengatur `mode: 'production'` dan meneruskannya ke plugin.
- `manifest` dan `demo_manifest`: daftar paket bahasa untuk mode produksi, digunakan untuk menghasilkan `i18nReg` dan `i18nDemo`.
- `define`: tabel penggantian konstanta saat kompilasi.
- `disable_html`: saat diatur ke `true`, plugin HTML akan dinonaktifkan.
- `emit_manifest`: saat diatur ke `true`, file manifest Rsbuild akan dihasilkan.
- `onI18n`: callback pembaruan kamus `onI18n(comp_key)`, jika dihilangkan akan menyegarkan melalui siaran SSE.
- `extra_plugins`: daftar plugin Rsbuild yang ditambahkan setelah plugin WebC.
- `extra_alias`: alias jalur yang ditambahkan setelah alias runtime dan dapat menimpa pemetaan bawaan.

Konfigurasi secara tetap menggunakan lingkungan `web`, saat memantau akan mengabaikan `.git`, `node_modules`, dan direktori `i18n` di tingkat mana pun.

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest, onI18n })` diekspor dari entri default, semua field dapat diabaikan, `cwd` defaultnya `process.cwd()`, `from_lang` defaultnya `zh`, `is_prod` defaultnya `false`, manifest defaultnya objek kosong。

Prefiks permintaan pengembangan `DEV_I18N_PREFIX` dan jalur aliran peristiwa `I18N_WATCH_PATH` diekspor dari `@webc.site/rsbuild/const.js`, masing-masing `/_i18n/` dan `/_i18n_watch`。Perilaku plugin meliputi:

- Jalankan `stylCheck` sebelum mengubah `.styl`, lalu kompilasi melalui `@1-/stylus`。
- Kompilasi templat `.pug` menjadi modul pembaruan DOM sisi browser。
- Gunakan `i18nFile` dari `@webc.site/compile` untuk mengubah modul yang mengimpor makro `$i18n`, lokasikan `i18n/<from_lang>/_.nt` terdekat ke atas, dan otomatis dipotong di batas direktori `demo/` untuk mencegah file demonstrasi salah menggunakan entri komponen inti secara lintas batas。
- Dalam mode produksi, entri paket utama dikompilasi melalui `manifest` menjadi `i18nReg`, sedangkan paket demonstrasi dikompilasi melalui `demo_manifest` menjadi `i18nDemo`。
- Server pengembangan menyediakan antarmuka kompilasi sesuai permintaan `/_i18n/<comp_key>/<lang>.js` dan pengiriman SSE `/_i18n_watch`。Setelah memantau perubahan file `.nt`, panggil `onI18n(comp_key)`; jika diabaikan, siaran ke klien SSE。

### boot dan runtimeMapBuild

Impor dari `@webc.site/rsbuild/boot.js`:

- `runtimeMapBuild()`: Mengurai jalur sebenarnya dari `@webc.site/rsbuild/css.js` dan `@webc.site/pugc/rt.js`, mengembalikan `{ alias, dl_map }`。`alias` digunakan Rsbuild untuk mengurai impor runtime, `dl_map` memetakan nama modul ke `[nama file unduhan, jalur absolut]`。
- `i18nBootCode(opts)`: Menghasilkan string kode panduan bahasa。`opts` mendukung field berikut:
  - `ui_root`: Direktori komponen, digunakan untuk menemukan `ui/$i18n/_.js`。
  - `lang_li`: Daftar bahasa yang tersedia。
  - `from_lang`: Bahasa sumber, defaultnya string kosong。
  - `lang_expr`: String ekspresi yang diteruskan sebagai bahasa awal; jika diabaikan, dideteksi oleh runtime。
  - `lang_hash_li`: Daftar hash paket bahasa seluruh situs; jika diteruskan, menghasilkan `setPacks(lang_base, lang_hash_li)`。
  - `lang_base`: Prefiks paket bahasa, defaultnya `'/'`。
  - `dev_watch`: Jika diatur ke `true`, impor `devWatch` dari `$i18n/dev.js` dan hubungkan ke aliran peristiwa hot-reload。

### stylCheck dan stylCompile

Impor dari `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`: Memeriksa apakah ada aturan `@import` di semua file yang berakhiran `/_.styl`; jika ditemukan referensi lintas komponen, lempar kesalahan terstruktur `[10, message]` dan beri petunjuk untuk mengimpornya di `_.js`。
- `stylCompile(code, file_path)`: Jalankan `stylCheck` terlebih dahulu, lalu kompilasi melalui `@1-/stylus` menjadi string CSS yang mempertahankan nesting asli。Pratinjau pengembangan, pembangunan situs, dan distribusi komponen berbagi entri ini。

### Penyuntikan Gaya dan Aliran Peristiwa

- `css(txt, root = globalThis.document)`: Diimpor dari `@webc.site/rsbuild/css.js`. Menyuntikkan teks gaya ke dokumen atau Shadow Root yang ditentukan, deduplikasi berdasarkan kontainer, mengembalikan `CSSStyleSheet` atau elemen `<style>` yang disuntikkan; mengembalikan `null` jika duplikat atau tidak valid.
- `cssLoad(url, doc = globalThis.document)`: Menyuntikkan tautan lembar gaya yang mengarah ke `url` ke dalam dokumen, deduplikasi berdasarkan alamat, mengembalikan elemen `<link>` atau `null`.
- `sseHub()`: Diimpor dari `@webc.site/rsbuild/sse.js`, mengembalikan `{ serve, broadcast, close }`. `serve(req, res)` mengambil alih respons SSE, `broadcast(data = 'reload')` menyiarkan pesan, `close()` mengakhiri dan membersihkan semua klien.
