# @webc.site/compile

Gunakan OXC untuk mengurai JS, eslint-scope untuk mengidentifikasi binding impor, dan MagicString untuk mengubah kode sumber serta menghasilkan source map.

Menyelesaikan tiga tugas kompilasi inti: menulis ulang panggilan `$i18n` di dalam komponen, memvalidasi dan mengemas entri terjemahan `.nt` menjadi paket bahasa yang ringkas, serta memindai dependensi paket relatif dan pihak ketiga dalam kode sumber.

## Penggunaan

Demo berasal dari [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js):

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
  ['zh', 'Halo，'],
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

## Antarmuka

### i18nFile

Diimpor dari `@webc.site/compile`. Compiler mengenali `$i18n` yang diimpor secara relatif dari `$i18n/_.js` dan mendukung alias impor. Parameter atau variabel lokal dengan nama yang sama di dalam fungsi bersarang tetap dipertahankan. Makro hanya dapat dipanggil secara langsung dan menerima satu fungsi panah. Menetapkan makro ke variabel lain, meneruskan beberapa argumen, atau menggunakan dekonstruksi pada parameter bentuk akan memicu `ERR_MACRO_ARG`. Nama parameter harus ada dalam kamus sumber.

- Pada `i18nFile(code, file_path, root, from_lang, options)`, `code` adalah kode sumber modul, `file_path` adalah jalur absolut modul, `root` adalah direktori root komponen, dan `from_lang` adalah bahasa sumber. `options` berisi `mode`, `manifest`, dan `demo_manifest`; `mode` dapat berupa `dev`, `prod`, atau `comp`, dua yang terakhir adalah manifest yang dihasilkan oleh `compileNt`. Jika tidak ada makro yang diimpor, fungsi mengembalikan `undefined` dan pemanggil tetap mempertahankan teks asli. Setelah makro ditemukan, fungsi mengembalikan `{ code, map }`; pada mode komponen mandiri `comp`, source map tidak dihasilkan dan `map` bernilai `null`.
- Compiler mencari kamus sumber ke atas dari modul saat ini hingga mencapai `demo/` atau direktori root proyek. Modul bantuan
- Mode pengembangan `dev` langsung memverifikasi nama kunci menggunakan kamus sumber, mendekonstruksi berdasarkan nama kunci, dan secara otomatis mengimpor `i18nDev` dari `$i18n/dev.js`. Pembaruan panas dapat menyesuaikan urutan entri. `devLangCode` hanya mengompilasi komponen dan bahasa yang diminta.
- Callback produksi mendekonstruksi berdasarkan indeks numerik dari kamus sumber. Jika indeks `copy` adalah 0 dan `failed` adalah 2, callback `(failed, copy) => …` dikompilasi menjadi `({2:failed,0:copy}) => …`.
- Mode produksi `prod` menghasilkan `i18nReg` berdasarkan `manifest`, dan menghasilkan `i18nDemo` untuk demo daring berdasarkan `demo_manifest`. Mode komponen mandiri `comp` menggunakan `i18nComp(import.meta.url, …)` untuk menemukan paket bahasa komponen itu sendiri.

Fungsi bantuan kompilasi bahasa yang diimpor dari `@webc.site/compile/intl/compile.js`:

- `devLangCode(comp_dir, from_lang, lang)`: Membaca kamus sumber komponen dan entri bahasa yang ditentukan, lalu mengembalikan kode modul paket bahasa mode pengembangan. Jika bahasa target tidak tersedia, gunakan bahasa sumber sebagai fallback.
- `compRead(dir, from_lang)`: Membaca semua bahasa komponen, lalu mengembalikan `{ keys, lang_li, fb_li, lang_map }`. Jika tidak ada kamus sumber, mengembalikan `undefined`. `keys` adalah pemetaan dari nama kunci ke indeks numerik, sedangkan `lang_map` adalah pemetaan dari bahasa ke objek kamus.

### Rilis komponen mandiri

`webc dl` langsung membaca kamus masing-masing komponen, menggunakan kembali `compAssets` untuk menghasilkan paket bahasa, sehingga menghindari pemindaian rekursif dan pencampuran entri dari subdirektori.

Impor `pubCompTransform(code, comp = '', min_css = '', svg_hash_li = [])` dari `@webc.site/compile/pub.js`. `code` adalah kode sumber modul yang akan dirilis, `comp` adalah nama komponen (jika dihilangkan, diproses sebagai blok bersama), `min_css` adalah teks gaya yang disematkan ke dalam panggilan `cssLoad`, dan `svg_hash_li` adalah daftar hash SVG bersama yang perlu diimpor di bagian atas modul. Fungsi ini mengembalikan string kode sumber yang telah dimodifikasi, mengubah jalur relatif versi unduhan menjadi jalur CDN, menyuntikkan CSS dan SVG bersama, serta mengarahkan panggilan `i18nComp` yang diimpor ke `./i18n/<comp>/`.

Konfigurasi default global komponen ditempatkan di `default.js` pada direktori yang sama. `webc dl` mempertahankan kode sumber yang dapat diedit dan mengumpulkan dependensinya, sedangkan `webc pub` memublikasikan entri sebagai `nama-komponen.default.js` dan secara sinkron menulis ulang impor relatif ke `./_.js` serta komponen lainnya.

### Alat file dan tipe

Diimpor dari `@webc.site/compile/fs.js`:

- `posNorm(path_str)`: Menyatukan jalur ke format POSIX dengan garis miring ke depan; jika string kosong, mengembalikan `'.'`.
- `realDir(path_str)`: Menormalisasi dan menyelesaikan jalur direktori aktual setelah mengikuti tautan simbolis; jika jalur tidak ada, mengembalikan jalur absolut hasil resolusi.
- `isDir(path_str)`: Memeriksa apakah jalur ada dan merupakan direktori.
- `isPathIn(parent, child)`: Memeriksa apakah `child` berada di dalam `parent` atau sama dengan `parent`.
- `dirClean(dir)`: Menghapus direktori secara rekursif, lalu membuat ulang direktori kosong.
- `fileCopy(src, dst)`: Membuat direktori induk target dan menyalin file.
- `sha(input, len = 12, enc = 'base64url')`: Menghitung ringkasan SHA-256 yang dipotong.
- `csvSplit(li = [])`: Memisahkan daftar parameter yang dipisahkan koma, lalu menghilangkan duplikat dan nilai kosong.
- `pkgVerRead(dir, fallback = '0.1.0')`: Membaca nomor versi dari `package.json` di direktori target.

Impor `attrEsc(val)`, `htmlEsc(val)`, dan `xmlEsc(val)` dari `@webc.site/compile/escape.js`, masing-masing untuk escape nilai atribut, teks HTML, dan teks XML. Ketiganya meng-escape `&`, `<`, `>`, dan `"`; dua fungsi terakhir meng-escape tanda kutip tunggal menjadi `&#39;` dan `&apos;`.

Impor fungsi pengecekan tipe `isStr(val)`, `isArr(val)`, `isBuf(val)`, dan `isObj(val)` dari `@webc.site/compile/type.js`. Fungsi-fungsi tersebut menentukan tipe dasar berdasarkan konstruktor, tanpa menggunakan `typeof` atau pemeriksaan lintas realm.

### Alat Pemindaian dan AST

Impor dari `@webc.site/compile/scan.js`:

- `dirSubList(dir)`: Mengembalikan daftar nama subdirektori di dalam direktori, diurutkan berdasarkan nama, dan mengabaikan item yang diawali titik.
- `walkFiles(dir, skip_name = '')`: Secara rekursif mengembalikan semua jalur file di dalam direktori; item tingkat atas dengan nama yang ditentukan dapat dilewati.
- `compScan(ui_root)`: Memindai direktori komponen yang berisi `_.js` atau `_.styl`, lalu mengembalikan daftar `{ name, dir, demo_file, kind, has_demo, has_js, has_styl, has_export, has_default, has_i18n }`.
- `langScan(ui_root, extra_dir_li = [], from_lang = 'zh', comp_li = null)`: Menggabungkan kode bahasa dari komponen dan direktori tambahan, lalu mengembalikan daftar yang sudah diurutkan dan deduplikasi. Hasil `compScan` yang sudah ada dapat diteruskan melalui `comp_li` untuk digunakan kembali.

Impor dari `@webc.site/compile/ast.js`:

- `jsParse(code, file_path = 'input.js', range = false)`: Menggunakan oxc untuk mengurai ESM, lalu mengembalikan AST program. Jika terjadi kesalahan sintaks, lempar `[ERR_MACRO_ARG, file_path, message]`.
- `astVisit(program, handlers)`: Menelusuri AST menggunakan `Visitor` oxc, dengan `handlers` yang menggunakan tipe node sebagai kunci.

### compileNt

Impor `compileNt` dan `checkNt` dari `@webc.site/compile/nt.js`. Letakkan daftar direktori pada parameter pertama. Setiap pemanggilan membaca konfigurasi secara independen sehingga kompilasi dapat dilakukan secara konkuren.

`await compileNt(dir_li, options)` memindai entri `i18n/<bahasa>/_.nt` di bawah direktori yang ditentukan dan mengompilasinya menjadi paket bahasa melalui [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) dan [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt):

- `options` dapat dihilangkan. `cwd` secara default menggunakan direktori kerja saat ini, `from_lang` secara default `zh`, `mode` secara default `prod`, dan `suffix` secara default `.js`.
- `accept(dir)` menentukan apakah akan memindai sebelum masuk ke direktori. Dengan meneruskan `dict_map`, kamus yang sudah diparsing dapat disimpan per direktori untuk digunakan kembali dalam proses build yang sama. Situs menamai sumber daya berdasarkan byte akhir; atur `suffix: null` untuk melewati perhitungan hash nama file perantara.
- Secara default, demo dilewati. Gunakan `include_demo: true` untuk menyertakan demo, atau `demo_only: true` untuk hanya mengompilasi demo. Saat hanya mengompilasi demo, kamus demo yang tidak ada tetap diizinkan; fungsi mengembalikan daftar kosong dan daftar sumber daya kosong. Pada mode lain, jika kamus sumber tidak ditemukan, akan dilaporkan kesalahan.
- Output berupa modul ESM dengan penyesuaian HTML yang disematkan sesuai kebutuhan. Setiap entri `manifest` berisi nomor komponen `id`, pemetaan nama kunci ke indeks `keys`, dan daftar bahasa `lang_li`. Kamus mempertahankan semua kunci bahasa sumber dan mengurutkannya sesuai urutan file sumber.
- `dev` menghasilkan objek nama kunci per komponen, mendukung penyisipan dan penataan ulang entri saat hot reload. `comp` menghasilkan array yang dibaca berdasarkan indeks untuk komponen independen dan demo daring. Path file keduanya adalah `<comp_key>/<lang>.js`.
- `prod` merangkum array komponen utama berdasarkan bahasa dan menggunakan 12 karakter pertama SHA-256 yang di-encode base64url sebagai nama file. Entri yang hilang secara otomatis diisi dengan fallback bahasa sumber dan dicatat ke `diag_li`.
- Mengembalikan `{ manifest, asset_li, diag_li }`

### checkNt

`await checkNt(dir_li, cwd, from_lang)` memeriksa kamus komponen dan demo. Jika direktori kerja dihilangkan, gunakan direktori saat ini. Jika bahasa sumber dihilangkan, periksa semua bahasa; jika ditentukan, periksa bahasa tersebut saja.

- Memaksa setiap direktori bahasa hanya memiliki satu file `_.nt`, nama kunci harus sesuai dengan spesifikasi pengidentifikasi dan nilainya hanya boleh berupa string atau array string, serta memvalidasi keabsahan slot variabel [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)

### Pemindaian dan Pemeriksaan Dependensi

Impor dari `@webc.site/compile/dep_li.js`:

- `specScan(code, file_path)` mengembalikan jalur relatif, nama modul lengkap, keberadaan ekspor, dan keberadaan ekspor default; mengenali impor statis, ekspor ulang, serta impor dinamis yang menggunakan string atau templat tanpa interpolasi.
- `importScan(code, file_path = 'input.js')`: Mengurai `import` statis dan `import()` dinamis literal, lalu mengembalikan `{ rel_li, pkg_li }`, otomatis menghilangkan duplikat serta memfilter protokol bawaan `node:` dan `bun:`

Impor `depGraph` dan `depWalk` dari `@webc.site/compile/source.js`.

```js
const [scan, dependencies] = depGraph(root_li, alias_root, expand)
const dirs = depWalk(entry_dirs, dependencies, check)
```

- `root_li` mencantumkan direktori root komponen lokal dan eksternal. `alias_root` adalah direktori yang ditunjuk oleh `@webc.site/ui/`. Tautan simbolis tetap mempertahankan jalur logis di dalam proyek.
- `scan(file)` hanya menganalisis file yang sama sekali dalam setiap build, mempertahankan informasi referensi dan ekspor, serta melepaskan pohon sintaksis. `expand(spec, follow)` dapat menambahkan file yang sesuai dengan modul virtual dan alias framework.
- `dependencies(dir, demo = false, entry_li = [])` memindai direktori dan entri tambahan, lalu mengembalikan pemetaan dari direktori komponen ke jalur perantara. Secara default, direktori demo dilewati, tetapi file demo yang diimpor secara eksplisit tetap disertakan dalam pemeriksaan.
- `depWalk` memanggil `check(dir, chain)` setiap kali mencapai direktori baru. Hasilnya diurutkan berdasarkan urutan dependensi yang muncul lebih dulu. Pemindaian mencakup impor statis, ekspor ulang, impor dinamis, alamat sumber daya, serta penyertaan gaya dan templat. Impor dinamis yang bukan literal harus ditandai secara eksplisit sebagai pemuatan saat runtime.

### Alat Sumber Daya SVG

- `@webc.site/compile/svgDataUrl.js` secara default mengekspor `svgDataUrl(source)`: Mengompresi spasi dan tanda kutip pada SVG sederhana, lalu mengembalikan alamat `data:image/svg+xml,` yang dapat langsung ditulis ke CSS. Jika SVG berisi teks, CDATA, atau campuran tanda kutip, struktur aslinya tetap dipertahankan.
- `@webc.site/compile/svgShare.js` secara default mengekspor `svgShare(css_map, share)`: `css_map` adalah pemetaan dari kunci sumber daya ke teks CSS. `share(hash, definition, owner_set)` menerima hash definisi SVG yang dibagikan, definisi variabel `--w_<hash>`, serta himpunan kunci sumber daya pemiliknya. Jika satu sumber daya digunakan berulang kali, definisinya tetap berada di dalam lembar gayanya sendiri; jika digunakan bersama oleh beberapa sumber daya, definisi tersebut diserahkan ke fungsi pemanggil balik. Fungsi ini mengubah `css_map` secara langsung.

### Kode Kesalahan dan Konstanta

Diimpor dari `@webc.site/compile/const.js`:

- Kode kesalahan numerik: `ERR_NT_NESTED` (1), `ERR_NT_KEY` (2), `ERR_NT_VAR` (3), `ERR_MACRO_ARG` (4), `ERR_KEY_MISSING` (5), `ERR_NT_MULTI` (6), `ERR_NT_EMPTY` (7)
- Konstanta mode: `MODE_DEV`, `MODE_COMP`, `MODE_PROD`
