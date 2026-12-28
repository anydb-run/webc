# @webc.site/compile

Gunakan OXC untuk menghurai JS, eslint-scope untuk mengenal pasti ikatan import, dan MagicString untuk mengubah suai kod sumber serta menjana peta sumber.

Melengkapkan tiga tugas kompilasi teras: menulis semula panggilan `$i18n` dalam komponen, mengesahkan dan membungkus entri terjemahan `.nt` kepada pakej bahasa yang padat, serta mengimbas kebergantungan pakej relatif dan pihak ketiga dalam kod sumber.

## Penggunaan

Demonstrasi diambil daripada [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js):

```js
import { mkdirSync, mkdtempDisposableSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { i18nFile } from '@webc.site/compile'
import { importScan } from '@webc.site/compile/dep_li.js'
import { checkNt, compileNt } from '@webc.site/compile/nt.js'

using tmp = mkdtempDisposableSync(join(tmpdir(), 'webc-compile-'))
const cwd = tmp.path,
  dir = join(cwd, 'ui/Demo'),
  file = join(dir, '_.js'),
  src =
    "import { $i18n } from '../$i18n/_.js'\n" +
    'export default (el, name) => $i18n(hello => { el.textContent = hello(name) })'

for (const [lang, text] of [
  ['zh', 'Hai,'],
  ['en', 'Hello, ']
]) {
  const folder = join(dir, 'i18n', lang)
  mkdirSync(folder, { recursive: true })
  writeFileSync(join(folder, '_.nt'), 'hello: ' + text + '$[name]\n')
}

await checkNt(['ui'], cwd)
const { manifest, asset_li } = await compileNt(['ui'], { cwd }),
  { code } = await i18nFile(src, file, cwd, 'zh', { mode: 'prod', manifest })

console.log(code, importScan(code, file))
console.log(asset_li.map(({ filename }) => filename))
```

## Antara muka

### i18nFile

Diimport daripada `@webc.site/compile`. Pengkompil mengenal pasti `$i18n` yang diimport secara relatif daripada `$i18n/_.js` dan menyokong alias import. Parameter atau pemboleh ubah setempat dalam fungsi bersarang yang bernama sama dikekalkan seperti asal. Makro hanya boleh dipanggil secara langsung dan menerima satu fungsi anak panah. Menugaskan makro kepada pemboleh ubah lain, menghantar beberapa argumen sebenar, atau menggunakan penguraian bentuk akan mencetuskan `ERR_MACRO_ARG`. Nama parameter mesti wujud dalam kamus sumber.

- Bagi `i18nFile(code, file_path, root, from_lang, options)`, `code` ialah kod sumber modul, `file_path` ialah laluan mutlak modul, `root` ialah direktori akar komponen, dan `from_lang` ialah bahasa sumber. `options` mengandungi `mode`, `manifest`, dan `demo_manifest`. `mode` boleh jadi `dev`, `prod`, atau `comp`; dua yang terakhir ialah manifes yang dijana oleh `compileNt`. Jika tiada makro diimport, fungsi ini mengembalikan `undefined` dan pihak pemanggil mengekalkan teks asal. Apabila makro ditemui, ia mengembalikan `{ code, map }`. Mod komponen bebas `comp` tidak menjana peta sumber, jadi `map` ialah `null`.
- Pengkompil mencari kamus sumber ke atas dari modul semasa sehingga mencapai `demo/` atau direktori akar projek. Fail masuk komponen dan modul bantuan dalam subdirektori mengikut peraturan yang sama.
- Dalam mod pembangunan `dev`, kamus sumber digunakan secara langsung untuk mengesahkan nama kunci dan melakukan penguraian berdasarkan nama kunci; `i18nDev` diimport secara automatik daripada `$i18n/dev.js`. Kemas kini panas boleh mengubah susunan entri. `devLangCode` hanya mengompil komponen dan bahasa yang diminta.
- Kali balik pengeluaran diuraikan mengikut indeks numerik dalam kamus sumber. Jika indeks `copy` ialah 0 dan `failed` ialah 2, kali balik `(failed, copy) => …` dikompil kepada `({2:failed,0:copy}) => …`.
- Mod pengeluaran `prod` menjana `i18nReg` berdasarkan `manifest`, dan menjana `i18nDemo` untuk demo dalam talian berdasarkan `demo_manifest`. Mod komponen bebas `comp` menggunakan `i18nComp(import.meta.url, …)` untuk mengenal pasti pakej bahasa komponen itu sendiri.

Daripada `@webc.site/compile/intl/compile.js` import fungsi bantuan kompilasi bahasa:

- `devLangCode(comp_dir, from_lang, lang)`: Membaca kamus sumber komponen dan entri bahasa yang ditetapkan, kemudian mengembalikan kod modul pakej bahasa mod pembangunan. Jika bahasa sasaran tiada, bahasa sumber digunakan sebagai sandaran.
- `compRead(dir, from_lang)`: Membaca semua bahasa komponen dan mengembalikan `{ keys, lang_li, fb_li, lang_map }`; jika tiada kamus sumber, ia mengembalikan `undefined`. `keys` ialah pemetaan daripada nama kunci kepada indeks numerik, manakala `lang_map` ialah pemetaan daripada bahasa kepada objek kamus.

### Penerbitan komponen bebas

`webc dl` membaca kamus setiap komponen secara langsung dan menggunakan semula `compAssets` untuk menjana pakej bahasa, sekali gus mengelakkan pengimbasan rekursif dan pencampuran entri daripada subdirektori.

Import `pubCompTransform(code, comp = '', min_css = '', svg_hash_li = [])` daripada `@webc.site/compile/pub.js`. `code` ialah kod sumber modul yang akan diterbitkan, `comp` ialah nama komponen (jika ditinggalkan, ia diproses sebagai blok kongsi), `min_css` ialah teks gaya yang disepadukan ke dalam panggilan `cssLoad`, dan `svg_hash_li` ialah senarai hash SVG kongsi yang perlu diimport di bahagian atas modul. Fungsi ini mengembalikan rentetan kod sumber yang telah diubah suai: laluan relatif versi muat turun ditukar kepada laluan CDN, CSS dan SVG kongsi disuntik, serta panggilan `i18nComp` yang diimport diarahkan ke `./i18n/<comp>/`.

Konfigurasi lalai global komponen diletakkan dalam `default.js` pada direktori yang sama. `webc dl` mengekalkan kod sumber boleh sunting dan mengumpul dependensinya; `webc pub` menerbitkan mata sebagai `namaKomponen.default.js` dan menulis semula secara serentak pengimportan relatif terhadap `./_.js` serta komponen lain.

### Alat fail dan jenis

Diimport daripada `@webc.site/compile/fs.js`:

- `posNorm(path_str)`: Menyeragamkan laluan kepada format POSIX berpalang ke hadapan
- `realDir(path_str)`：Menormalisasikan laluan direktori sebenar selepas penguraian pautan simbolik; jika laluan tidak wujud, kembalikan laluan mutlak yang telah dihurai.
- `isDir(path_str)`：Menentukan sama ada laluan wujud dan merupakan direktori.
- `isPathIn(parent, child)`：Menentukan sama ada `child` terletak di dalam `parent` atau sama dengan `parent`.
- `dirClean(dir)`：Memadam direktori secara rekursif kemudian mencipta semula direktori kosong.
- `fileCopy(src, dst)`：Mencipta direktori induk sasaran dan menyalin fail.
- `sha(input, len = 12, enc = 'base64url')`：Mengira ringkasan SHA-256 yang dipotong.
- `csvSplit(li = [])`：Memisahkan senarai parameter yang dipisahkan koma serta membuang duplikasi dan entri kosong
- `pkgVerRead(dir, fallback = '0.1.0')`: Membaca nombor versi daripada `package.json` dalam direktori sasaran.

Import `attrEsc(val)`, `htmlEsc(val)` dan `xmlEsc(val)` daripada `@webc.site/compile/escape.js`, masing-masing untuk melarikan nilai atribut, teks HTML dan teks XML. Ketiga-tiganya melarikan `&`, `<`, `>` dan `"`, manakala dua yang terakhir masing-masing melarikan tanda petik tunggal kepada `&#39;` dan `&apos;`.

Import fungsi penentu jenis `isStr(val)`, `isArr(val)`, `isBuf(val)` dan `isObj(val)` daripada `@webc.site/compile/type.js`. Fungsi-fungsi ini menentukan jenis asas mengikut pembina, tanpa menggunakan `typeof` atau pemeriksaan rentas realm.

### Alat Imbasan dan AST

Import daripada `@webc.site/compile/scan.js`:

- `dirSubList(dir)`: Mengembalikan senarai nama subdirektori di bawah direktori, diisih mengikut nama, dengan item bermula dengan titik diabaikan.
- `walkFiles(dir, skip_name = '')`: Secara rekursif mengembalikan semua laluan fail di bawah direktori, dengan pilihan untuk melangkau item atasan yang mempunyai nama tertentu.
- `compScan(ui_root)`：Imbas direktori komponen yang mengandungi `_.js` atau `_.styl`, dan kembalikan senarai `{ name, dir, demo_file, kind, has_demo, has_js, has_styl, has_export, has_default, has_i18n }`.
- `langScan(ui_root, extra_dir_li = [], from_lang = 'zh', comp_li = null)`：Gabungkan kod bahasa daripada komponen dan direktori tambahan, kemudian kembalikan senarai yang telah diisih dan dinyahduplikasi. `comp_li` boleh dihantar untuk menggunakan semula hasil `compScan` sedia ada.

Import daripada `@webc.site/compile/ast.js`:

- `jsParse(code, file_path = 'input.js', range = false)`：Gunakan oxc untuk menghurai ESM, dan kembalikan AST program. Jika terdapat ralat sintaks, lontarkan `[ERR_MACRO_ARG, file_path, message]`.
- `astVisit(program, handlers)`：Layari AST menggunakan `Visitor` oxc, dengan `handlers` berkey berdasarkan jenis nod.

### compileNt

Import `compileNt` dan `checkNt` daripada `@webc.site/compile/nt.js`. Letakkan senarai direktori pada parameter pertama. Setiap panggilan membaca konfigurasi secara berasingan, membolehkan kompilasi secara serentak.

`await compileNt(dir_li, options)`：Imbas entri `i18n/<bahasa>/_.nt` dalam direktori yang ditentukan, dan kompilkan kepada pakej bahasa menggunakan [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) dan [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt):

- `options` boleh diabaikan. `cwd` secara lalai menggunakan direktori kerja semasa, `from_lang` secara lalai ialah `zh`, `mode` secara lalai ialah `prod`, dan `suffix` secara lalai ialah `.js`.
- `accept(dir)` menentukan sama ada perlu mengimbas sebelum memasuki direktori. Dengan menghantar `dict_map`, kamus yang telah dihurai boleh disimpan mengikut direktori untuk digunakan semula dalam binaan yang sama. Laman web menamakan sumber berdasarkan bait akhir; tetapkan `suffix: null` untuk melangkau pengiraan hash nama fail perantaraan.
- Secara lalai, demo akan dilangkau. Gunakan `include_demo: true` untuk menyertakan demo, atau `demo_only: true` untuk hanya mengkompil demo. Apabila hanya mengkompil demo, ketiadaan kamus demo dibenarkan; senarai kosong dan senarai sumber kosong akan dikembalikan. Mod lain akan melaporkan ralat jika kamus sumber tidak ditemui.
- Mengeluarkan modul ESM dengan pengelakan HTML terbina dalam mengikut keperluan. Setiap item `manifest` mengandungi nombor komponen `id`, pemetaan nama kunci kepada subskrip `keys` dan senarai bahasa `lang_li`. Kamus mengekalkan semua kunci bahasa sumber, disusun mengikut urutan fail sumber.
- `dev` mengeluarkan objek nama kunci mengikut komponen, menyokong penyisipan dan susunan semula item semasa kemas kini panas. `comp` mengeluarkan array bacaan mengikut subskrip untuk komponen bebas dan demonstrasi dalam talian. Laluan fail kedua-duanya ialah `<comp_key>/<lang>.js`.
- `prod` menghimpun array komponen utama mengikut bahasa dan menggunakan 12 aksara pertama SHA-256 dalam format base64url sebagai nama fail; item yang hilang diisi secara automatik dengan bahasa sumber sebagai laluan dan dicatatkan dalam `diag_li`
- Mengembalikan `{ manifest, asset_li, diag_li }`

### checkNt

`await checkNt(dir_li, cwd, from_lang)`：Semak kamus komponen dan demo. Jika direktori kerja diabaikan, gunakan direktori semasa. Jika bahasa sumber diabaikan, semak semua bahasa; jika ditentukan, semak bahasa tersebut sahaja.

- Memaksa setiap direktori bahasa mempunyai paling banyak satu fail `_.nt`, nama kunci mematuhi spesifikasi pengenal pasti, dan nilai hanya boleh berupa rentetan atau tatasusunan rentetan, serta mengesahkan kesahan slot pemboleh ubah [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)

### Imbasan dan Pemeriksaan Kebergantungan

Import dari `@webc.site/compile/dep_li.js`：

- `specScan(code, file_path)` mengembalikan laluan relatif, nama modul penuh, ada atau tiada eksport serta ada atau tiada eksport lalai, dan mengenal pasti import statik, eksport semula, serta import dinamik yang menggunakan rentetan atau templat tanpa interpolasi.
- `importScan(code, file_path = 'input.js')`: Menghurai `import` statik dan `import()` dinamik dalam bentuk literal, mengembalikan `{ rel_li, pkg_li }`, menyingkirkan duplikat secara automatik serta menapis protokol terbina dalam `node:` dan `bun:`

Import `depGraph` dan `depWalk` daripada `@webc.site/compile/source.js`.

```js
const [scan, dependencies] = depGraph(root_li, alias_root, expand)
const dirs = depWalk(entry_dirs, dependencies, check)
```

- `root_li` menyenaraikan direktori akar komponen tempatan dan luaran. `alias_root` ialah direktori yang ditunjuk oleh `@webc.site/ui/`. Pautan simbolik mengekalkan laluan logik dalam projek.
- `scan(file)` hanya menghurai fail yang sama sekali bagi setiap binaan, mengekalkan maklumat rujukan dan eksport, serta membebaskan pepohon sintaks. `expand(spec, follow)` boleh menambah fail yang sepadan dengan modul maya dan alias rangka kerja.
- `dependencies(dir, demo = false, entry_li = [])` mengimbas direktori dan entri tambahan, lalu mengembalikan pemetaan daripada direktori komponen kepada laluan pertengahan. Secara lalai, ia melangkau direktori demonstrasi, tetapi fail demonstrasi yang diimport secara eksplisit masih disertakan dalam pemeriksaan.
- Apabila `depWalk` sampai ke direktori baharu, ia memanggil `check(dir, chain)`. Hasilnya disusun mengikut susunan kebergantungan mendahului. Pengimbasan meliputi import statik, eksport semula, import dinamik, alamat sumber, serta penyertaan gaya dan templat. Import dinamik yang bukan literal mesti ditandakan secara eksplisit sebagai pemuatan masa jalanan.

### Alat Sumber SVG

- `@webc.site/compile/svgDataUrl.js` mengeksport secara lalai `svgDataUrl(source)`：Mampatkan ruang kosong dan tanda petik dalam SVG ringkas, dan kembalikan alamat `data:image/svg+xml,` yang boleh ditulis terus ke dalam CSS. Jika mengandungi teks, CDATA, atau campuran tanda petik, struktur asalnya akan dikekalkan.
- `@webc.site/compile/svgShare.js` mengeksport secara lalai `svgShare(css_map, share)`：`css_map` ialah pemetaan daripada kunci sumber kepada teks CSS. `share(hash, definition, owner_set)` menerima hash definisi SVG yang dikongsi, definisi pemboleh ubah `--w_<hash>`, dan set kunci sumber pemiliknya. Apabila satu sumber digunakan berulang kali, definisi tersebut kekal dalam helaian gaya sendiri; definisi yang dikongsi oleh beberapa sumber akan diserahkan kepada fungsi balik untuk diproses. Fungsi ini mengubah suai `css_map` secara setempat.

### Kod ralat dan pemalar

Diimport daripada `@webc.site/compile/const.js`:

- Kod ralat berangka: `ERR_NT_NESTED` (1), `ERR_NT_KEY` (2), `ERR_NT_VAR` (3), `ERR_MACRO_ARG` (4), `ERR_KEY_MISSING` (5), `ERR_NT_MULTI` (6), `ERR_NT_EMPTY` (7)
- Pemalar mod: `MODE_DEV`, `MODE_COMP`, `MODE_PROD`
