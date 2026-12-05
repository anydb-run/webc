# @webc.site/compile

Pustaka alat kompilasi sisi depan yang berbasis [oxc-parser](https://www.npmjs.com/package/oxc-parser) dan [magic-string](https://www.npmjs.com/package/magic-string).

Menyelesaikan tiga tugas kompilasi inti: menulis ulang panggilan `$i18n` di dalam komponen, memvalidasi dan mengemas entri terjemahan `.nt` menjadi paket bahasa yang ringkas, serta memindai dependensi paket relatif dan pihak ketiga dalam kode sumber.

## Penggunaan

Demo berasal dari [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js):

```js
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { i18nTransform } from '@webc.site/compile'
import { importScan } from '@webc.site/compile/deps.js'
import { checkNt, compileNt } from '@webc.site/compile/nt.js'

const SRC =
  "import { $i18n } from '@webc.site/i18n'\n" +
  "import { $txt } from '@webc.site/web'\n" +
  "import helper from './helper.js'\n\n" +
  'export default (el, name) =>\n' +
  '  $i18n((hello) => {\n' +
  '    $txt(el, hello(name) + helper())\n' +
  '  })\n'

// Mengubah fungsi callback $i18n menjadi akses indeks array mode produksi, dan menghasilkan source map
const transformed = i18nTransform(
  SRC,
  'ui/Demo/_.js',
  'ui/Demo',
  { hello: 0 },
  true,
  0
)
console.log('transformed:', transformed.changed)

// Mengekstrak jalur modul relatif dan nama paket npm pihak ketiga dari kode sumber
const scanned = importScan(SRC, 'ui/Demo/_.js')
console.log('deps:', scanned)

// Memvalidasi dan membangun paket bahasa Web ESM serta Lynx JSON secara terpisah
const work_dir = mkdtempSync(join(tmpdir(), 'webc-compile-ex-'))
try {
  mkdirSync(join(work_dir, 'ui/Demo/i18n/zh'), { recursive: true })
  mkdirSync(join(work_dir, 'ui/Demo/i18n/en'), { recursive: true })
  writeFileSync(
    join(work_dir, 'ui/Demo/i18n/zh/_.nt'),
    'hello: Halo, $[name]\n'
  )
  writeFileSync(
    join(work_dir, 'ui/Demo/i18n/en/_.nt'),
    'hello: Hello, $[name]\n'
  )

  await checkNt({ dir_li: ['ui'], cwd: work_dir, from_lang: 'zh' })
  const web_res = await compileNt({
      dir_li: ['ui'],
      cwd: work_dir,
      from_lang: 'zh',
      target: 'web'
    }),
    lynx_res = await compileNt({
      dir_li: ['ui'],
      cwd: work_dir,
      from_lang: 'zh',
      target: 'lynx'
    })

  console.log(
    'web assets:',
    web_res.asset_li.map((a) => a.filename)
  )
  console.log(
    'lynx assets:',
    lynx_res.asset_li.map((a) => a.filename)
  )
} finally {
  rmSync(work_dir, { recursive: true, force: true })
}
```

## Antarmuka

### i18nTransform

Diekspor dari entri default `@webc.site/compile`, dengan tanda tangan `i18nTransform(code, file_path, comp_key, key_map, is_prod = false, comp_id = 0)`:

- Mengganti impor dan panggilan `$i18n` dari `@webc.site/i18n` menjadi `i18nReg` (mode produksi) atau `i18nDev` (mode pengembangan)
- Memvalidasi bahwa callback harus berupa fungsi panah dan semua parameter formalnya adalah pengidentifikasi murni, lalu menulis ulang referensi parameter yang tidak tertutup secara aman dalam rantai lingkup (mendukung perluasan properti ringkas objek seperti `{ hello }` -> `{ hello: _l[0] }`)
- Mengembalikan `{ code, map, changed }`; jika tidak ada penggunaan `$i18n`, mengembalikan `changed: false` secara langsung

### Konversi Pengemasan Komponen Mandiri

Sama seperti yang diekspor dari entri default `@webc.site/compile`:

- `i18nTransformComp(code, file_path, key_map, from_lang, lang_li, base_rel = './i18n/')`: Menulis ulang `$i18n(...)` menjadi panggilan runtime ESM mandiri `i18nComp(import.meta.url, ...)`
- `pubCompTransform(code, comp, min_css = '', svg_hash_li = [])`: Mengubah impor relatif `cssLoad` dan `../` dalam produk langkah pertama menjadi struktur direktori root rilis, menyuntikkan CSS terkompresi dan referensi `./svg/<hash>.js` yang telah dideduplikasi, serta mengarahkan ulang `./i18n/<comp>/`

### Alat Jalur File

Diimpor dari `@webc.site/compile/fs.js`:

- `posNorm(path_str)`: Menyeragamkan jalur menjadi format POSIX dengan garis miring ke depan
- `realDir(path_str)`: Menormalisasi dan mengurai jalur direktori aktual setelah mengikuti tautan simbolis
- `isDir(path_str)`: Memeriksa apakah jalur tersebut ada dan merupakan direktori

### compileNt

Diimpor dari `@webc.site/compile/nt.js`, memindai entri `i18n/<bahasa>/_.nt` di direktori yang ditentukan dan mengompilasinya menjadi paket bahasa melalui [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) dan [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt):

- Menerima konfigurasi `{ dir_li, cwd, from_lang = 'zh', target = 'web', mode = 'prod', suffix = '.js', include_demo = false }`
- Mendukung `target: 'web'` (menghasilkan array ekspor default ESM dan modul fungsi panah, dengan penyisipan escaping HTML minimal sesuai kebutuhan) dan `target: 'lynx'` (menghasilkan array potongan JSON ringkas)
- Mode pengembangan menghasilkan paket komponen tunggal berdasarkan `<comp_key>/<lang>.js`; mode produksi mengumpulkan semua komponen berdasarkan bahasa dan menggunakan 12 karakter pertama SHA-256 yang di-base64url sebagai nama file. Entri yang hilang secara otomatis diisi dengan fallback bahasa sumber dan dicatat ke dalam `diag_li`
- Mengembalikan `{ manifest, asset_li, diag_li }`

### checkNt

Diimpor dari `@webc.site/compile/nt.js`, melakukan prapemeriksaan struktur statis dan sintaksis:

- Menerima konfigurasi `{ dir_li = ['ui'], cwd, from_lang = '', include_demo = true }`
- Memaksa setiap direktori bahasa hanya memiliki satu file `_.nt`, nama kunci harus sesuai dengan spesifikasi pengidentifikasi dan nilainya hanya boleh berupa string atau array string, serta memvalidasi keabsahan slot variabel [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)

### importScan

Diimpor dari `@webc.site/compile/deps.js`, `importScan(code, file_path = 'input.js')` mengurai `import` statis dan `import()` dinamis literal:

- Mengembalikan `{ rel_li, pkg_li }`, secara otomatis menghilangkan duplikat dan memfilter protokol bawaan `node:` serta `bun:`, digunakan oleh `webc add` untuk mengurai dependensi komponen secara rekursif dan mengumpulkan nama paket

### Kode Kesalahan dan Konstanta

Diimpor dari `@webc.site/compile/const.js`:

- Kode kesalahan numerik: `ERR_NT_NESTED` (1), `ERR_NT_KEY` (2), `ERR_NT_VAR` (3), `ERR_MACRO_ARG` (4), `ERR_KEY_MISSING` (5), `ERR_NT_MULTI` (6), `ERR_NT_EMPTY` (7)
- Konstanta mode dan target: `MODE_DEV`, `MODE_PROD`, `TARGET_WEB`, `TARGET_LYNX`, `IDENT_RE`
