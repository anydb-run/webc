# @webc.site/compile

Pustaka alat kompilasi bahagian hadapan yang berasaskan [oxc-parser](https://www.npmjs.com/package/oxc-parser) dan [magic-string](https://www.npmjs.com/package/magic-string).

Melengkapkan tiga tugas kompilasi teras: menulis semula panggilan `$i18n` dalam komponen, mengesahkan dan membungkus entri terjemahan `.nt` kepada pakej bahasa yang padat, serta mengimbas kebergantungan pakej relatif dan pihak ketiga dalam kod sumber.

## Penggunaan

Demonstrasi diambil daripada [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js):

```js
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { i18nTransform } from '@webc.site/compile'
import { importScan } from '@webc.site/compile/deps.js'
import { checkNt, compileNt } from '@webc.site/compile/nt.js'

const SRC =
  "import { $i18n } from '@webc.site/i18n'\n" +
  "import { $txt } from '../dom/_.js'\n" +
  "import helper from './helper.js'\n\n" +
  'export default (el, name) =>\n' +
  '  $i18n((hello) => {\n' +
  '    $txt(el, hello(name) + helper())\n' +
  '  })\n'

// Menukar fungsi panggilan balik `$i18n` kepada capaian indeks tatasusunan mod pengeluaran, dan menjana peta sumber
const transformed = i18nTransform(
  SRC,
  'ui/Demo/_.js',
  'ui/Demo',
  { hello: 0 },
  true,
  0
)
console.log('transformed:', transformed.changed)

// Mengekstrak laluan modul relatif dan nama pakej npm pihak ketiga daripada kod sumber
const scanned = importScan(SRC, 'ui/Demo/_.js')
console.log('deps:', scanned)

// Sahkan dan bina pek bahasa Web ESM
const work_dir = mkdtempSync(join(tmpdir(), 'webc-compile-ex-'))
try {
  mkdirSync(join(work_dir, 'ui/Demo/i18n/zh'), { recursive: true })
  mkdirSync(join(work_dir, 'ui/Demo/i18n/en'), { recursive: true })
  writeFileSync(
    join(work_dir, 'ui/Demo/i18n/zh/_.nt'),
    'hello: Helo, $[name]\n'
  )
  writeFileSync(
    join(work_dir, 'ui/Demo/i18n/en/_.nt'),
    'hello: Hello, $[name]\n'
  )

  await checkNt({ dir_li: ['ui'], cwd: work_dir, from_lang: 'zh' })
  const web_res = await compileNt({
    dir_li: ['ui'],
    cwd: work_dir,
    from_lang: 'zh'
  })

  console.log(
    'web assets:',
    web_res.asset_li.map((a) => a.filename)
  )
} finally {
  rmSync(work_dir, { recursive: true, force: true })
}
```

## Antara muka

### i18nTransform

Dieksport daripada titik masuk lalai `@webc.site/compile`, dengan tandatangan `i18nTransform(code, file_path, comp_key, key_map, is_prod = false, comp_id = 0)`:

- Menggantikan import dan panggilan `$i18n` daripada `@webc.site/i18n` dengan `i18nReg` (mod pengeluaran) atau `i18nDev` (mod pembangunan)
- Mengesahkan bahawa panggilan balik mestilah fungsi anak panah dan semua parameter formalnya ialah pengenal pasti tulen, serta menulis semula rujukan parameter yang tidak dilindungi secara selamat dalam rantaian skop (menyokong pengembangan atribut ringkas objek seperti `{ hello }` -> `{ hello: _l[0] }`)
- Mengembalikan `{ code, map, changed }`; jika tiada `$i18n` terlibat, mengembalikan `changed: false` seperti asal

### Pakej dan penukaran komponen bebas

Sama seperti yang dieksport daripada titik masuk lalai `@webc.site/compile`:

- `i18nTransformComp(code, file_path, key_map, from_lang, lang_li, base_rel = './i18n/')`: Menulis semula `$i18n(...)` kepada panggilan masa jalan ESM bebas `i18nComp(import.meta.url, ...)`
- `pubCompTransform(code, comp, min_css = '', svg_hash_li = [])`: Mengubah suai `cssLoad` dan import relatif `../` dalam hasil langkah pertama kepada struktur direktori akar penerbitan, menyuntik CSS termampat dan rujukan `./svg/<hash>.js` yang telah dinyahduplikasi, serta menghalakan semula `./i18n/<comp>/`

### Membaca Alatan dan Versi

Diimport daripada `@webc.site/compile/fs.js`:

- `posNorm(path_str)`: Menyeragamkan laluan kepada format palang ke hadapan POSIX
- `realDir(path_str)`: Menyeragamkan dan menghurai laluan direktori sebenar selepas pautan simbolik
- `isDir(path_str)`: Menentukan sama ada laluan wujud dan merupakan direktori
- `sha(input, len = 12, enc = 'base64url')`: Mengira ringkasan SHA-256 yang dipotong
- `csvSplit(li)`: Memecahkan senarai parameter yang dipisahkan koma serta menyingkirkan duplikat dan entri kosong
- `pkgVerRead(dir, fallback = '0.1.0')`: Membaca nombor versi `package.json` dalam direktori sasaran

### compileNt

Diimport daripada `@webc.site/compile/nt.js`, mengimbas entri `i18n/<bahasa>/_.nt` dalam direktori yang ditentukan dan mengompilnya kepada pakej bahasa melalui [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) dan [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt):

- Menerima konfigurasi `{ dir_li, cwd, from_lang = 'zh', mode = 'prod', suffix = '.js', include_demo = false, demo_only = false, allow_empty = false }`
- Output lalai ialah tatasusunan ESM dan modul fungsi anak panah; pemindahan HTML ringkas dibina mengikut keperluan; setiap entri `manifest` turut merekodkan `lang_li`
- Dalam mod pembangunan atau `demo_only`, pakej komponen/demonstrasi berasingan dikeluarkan mengikut `<comp_key>/<lang>.js`; dalam mod pengeluaran, komponen utama disatukan mengikut bahasa dan 12 aksara pertama SHA-256 dalam base64url digunakan sebagai nama fail. Entri yang hilang diisi secara automatik dengan bahasa sumber dan direkodkan dalam `diag_li`
- Mengembalikan `{ manifest, asset_li, diag_li }`

### checkNt

Diimport daripada `@webc.site/compile/nt.js`, melaksanakan prapemeriksaan struktur statik dan sintaks:

- Menerima konfigurasi `{ dir_li = ['ui'], cwd, from_lang = '', include_demo = true }`
- Memaksa setiap direktori bahasa mempunyai paling banyak satu fail `_.nt`, nama kunci mematuhi spesifikasi pengenal pasti, dan nilai hanya boleh berupa rentetan atau tatasusunan rentetan, serta mengesahkan kesahan slot pemboleh ubah [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)

### Imbasan dan Pemeriksaan Kebergantungan

Import daripada `@webc.site/compile/deps.js`:

- `importScan(code, file_path = 'input.js')`: Menghurai `import` statik dan `import()` dinamik dalam bentuk literal, mengembalikan `{ rel_li, pkg_li }`, menyingkirkan duplikat secara automatik serta menapis protokol terbina dalam `node:` dan `bun:`
- `bareImportFind(out_dir, skip_name = '')`: Mengimbas secara rekursif fail `.js` dalam hasil binaan, mengembalikan `[rel, pkg_li]` bagi import pakej npm telanjang pertama yang masih ditemui (mengembalikan `null` jika kesemuanya telah disingkirkan)

### Kod ralat dan pemalar

Diimport daripada `@webc.site/compile/const.js`:

- Kod ralat berangka: `ERR_NT_NESTED` (1), `ERR_NT_KEY` (2), `ERR_NT_VAR` (3), `ERR_MACRO_ARG` (4), `ERR_KEY_MISSING` (5), `ERR_NT_MULTI` (6), `ERR_NT_EMPTY` (7)
- Pemalar mod: `MODE_DEV`, `MODE_PROD`, `IDENT_RE`
