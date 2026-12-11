# webc

Sistem komponen web fungsional tanpa framework yang minimalis beserta toolchain build.

Setiap komponen disimpan dalam direktori terpisah berisi kode sumber, style, entri multi-bahasa, dan titik masuk pratinjau; tahap build mendukung output artefak ESM native tanpa dependensi npm, yang dapat diunduh dan dimodifikasi langsung atau diimpor via URL online `import`.

Berbasis [oxc-parser](https://www.npmjs.com/package/oxc-parser), panggilan `$i18n` ditulis ulang pada tahap kompilasi menjadi akses paket bahasa berbasis indeks posisi, sehingga teks antarmuka diperbarui di tempat saat bahasa berpindah tanpa perlu memuat ulang halaman.

Pada tahap pengembangan, entri dimuat sesuai kebutuhan per komponen dan mendukung pembaruan panas; paket rilis independen dan demo komponen masing-masing memuat paket bahasa secara lazy per komponen; teks utama seluruh situs digabungkan per bahasa menjadi file hash konten, opsional diunggah ke object storage atau ditulis ke direktori lokal.

## Panduan Pengembangan

- [Alur pengembangan komponen](./dev.md): arsitektur reusabilitas empat lapis, pembuatan scaffolding, penulisan logika, dan alur penerimaan
- [Spesifikasi gaya dan desain mulus](./styl.md): sistem dasar `Lg`/`Bg`/`Btn`, pencegahan konflik nama kelas, dan spesifikasi liquid glass
- [Panduan penulisan dan debugging demo](./demo.md): pratinjau tanpa backend, multi-bahasa sesuai kebutuhan, hot reload, dan checklist penerimaan di browser
- [Spesifikasi i18n tahap kompilasi dan dokumentasi](./i18n.md): format entri, makro `$i18n`, pembaruan reaktif sumber data dinamis, dan terjemahan

## Instalasi

Instalasi global tool baris perintah (harus instal [Bun](https://bun.sh/) terlebih dahulu):

```sh
bun i -g @webc.site/cli
```

Saat mengembangkan pada source code repositori ini, setelah dependensi terinstal, dapat dijalankan cepat via script:

```sh
bun i
bun dev
bun test
```

## Penggunaan

Buat komponen, aktifkan pratinjau showcase, build paket komponen independen dalam dua tahap lalu unduh ke proyek konsumen:

```sh
# Buat scaffolding komponen baru
webc new Alert

# Aktifkan pratinjau showcase semua komponen (akses via browser ke http://127.0.0.1:3000)
webc dev

# Aktifkan debugging terisolasi untuk satu komponen (akses via browser ke http://127.0.0.1:3000)
webc dev Copy

# Build dan pratinjau lokal showcase statis independen (HTML + Islands + paket bahasa demo yang dimuat secara lazy)
webc site --preview

# Langkah 1: Build komponen yang dapat dibaca, tanpa dependensi npm, dan dapat diunduh ke dist/dl
webc dl

# Langkah 2: Build paket dua lapis (referensi URL online dan rilis npm) dari dist/dl ke dist/pub
webc pub

# Unduh komponen beserta dependensinya tanpa npm dari CDN atau direktori lokal ke src/ui (tanpa mengubah package.json)
webc add Copy Toast -o src/ui
```

Anda juga dapat mengimpor hasil build langkah kedua melalui URL online langsung di browser atau kode frontend (komponen gaya murni hanya diimpor untuk efek samping):

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
import 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Load.js'
```

## Struktur Paket

- [@webc.site/cli](../../pkg/cli/): tool baris perintah, mengintegrasikan scaffolding, debugging, terjemahan, build dua tahap, unduhan tanpa npm, dan alur pengemasan situs statis
- [@webc.site/compile](../../pkg/compile/): compiler AST `$i18n`, scanner dependensi impor, dan validator kompilasi paket bahasa `.nt`
- [@webc.site/i18n](../../pkg/i18n/): manajemen status multi-bahasa, bus global lintas instans, broadcast lintas tab, dan loader on-demand saat runtime
- [@webc.site/rsbuild](../../pkg/rsbuild/): plugin [Rsbuild](https://rsbuild.dev/) yang mengintegrasikan validasi Stylus, generator bootstrap publik, dan transformasi kompilasi `$i18n`
- [@webc.site/site](../../pkg/site/): mesin situs statis dan sub-paket demo berbasis Pug dan Markdown tanpa regex (termasuk sitemap, RSS, RealFavicon, dan timeline sejarah)

## Direktori Komponen

- `ui/<nama_modul>/`: semua modul pertama yang dapat direferensikan dan diunduh secara independen ditata rata di bawah [ui/](../../ui/):
  - Alat JS murni (penamaan camelCase, seperti [dom](../../ui/dom/), [key](../../ui/key/), [lazyMount](../../ui/lazyMount/), [link](../../ui/link/), [pjax](../../ui/pjax/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [scrollSpy](../../ui/scrollSpy/), [store](../../ui/store/), dll.): secara default hanya berisi `_.js` dan `i18n/<bahasa>/README.md` (modul yang memerlukan percobaan interaktif seperti `dom` juga dapat menyertakan `demo/`), tanpa `_.styl`
  - Komponen gaya dasar (kelas `style`, penamaan PascalCase): hanya berisi `_.styl` dan file entri efek samping `_.js` tanpa ekspor JS (mengimpor gaya sendiri serta gaya dasar yang menjadi dependensinya), dapat dirujuk langsung melalui `import 'https://.../Load.js'`
  - Komponen interaktif dan tata letak (kelas `ui`, penamaan PascalCase): berisi `_.js`, `_.styl`, `i18n/<bahasa>/README.md`, dan `demo/`, mengekspor antarmuka pemasangan fungsi murni
  - `i18n/<bahasa>/_.nt`: entri key-value datar satu lapis, mendukung interpolasi template [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)
  - `demo/`: titik masuk pratinjau independen dan entri khusus demo `demo/i18n/<bahasa>/_.nt`, secara otomatis terisolasi saat build paket komponen `dl`/`pub` dan paket bahasa situs utama, tidak dikemas ke halaman utama
- `site/`: layer perakitan showcase komponen, lihat [site/](../../site/), merakit kerangka situs dan island interaktif berdasarkan [site.nt](../../site/site.nt) dan template Pug

## Komponen Bawaan

### Style Dasar

- [Badge](../../ui/Badge/): label badge liquid glass
- [Bg](../../ui/Bg/): latar kanvas silk bercahaya lembut tanpa jahitan
- [Btn](../../ui/Btn/): sistem tombol liquid glass terpadu
- [DocGrid](../../ui/DocGrid/): Gaya tata letak kisi dokumen dua kolom dan tiga kolom
- [Lg](../../ui/Lg/): material dasar dan design token liquid glass
- [Load](../../ui/Load/): animasi loading melingkar CSS murni dan wadah placeholder

### Komponen Interaktif

- [Back](../../ui/Back/): tombol kembali kaca buram berbentuk lingkaran
- [Box](../../ui/Box/): popup modal (mendukung overlay, tombol tutup, dan penutupan via Esc)
- [Captcha](../../ui/Captcha/): alur popup CAPTCHA visual biner interaktif tanpa dependensi
- [Card](../../ui/Card/): kartu dan list kaca buram tanpa jahitan
- [CmdTab](../../ui/CmdTab/): Wadah pengalih tab antara baris perintah dan sumber instalasi
- [Copy](../../ui/Copy/): Komponen tombol ikon salin sekali klik (dengan petunjuk gelembung dan pengatur ulang otomatis)
- [I18n](../../ui/I18n/): Tombol beralih multibahasa dan pop-up pilihan gulir virtual
- [Input](../../ui/Input/): Kotak input kaca cair berlabel mengambang (mendukung RTL dan mode kesalahan)
- [Menu](../../ui/Menu/): Menu navigasi bilah samping kaca buram
- [Nav](../../ui/Nav/): Bilah navigasi transparan mengambang yang menempel di atas
- [NavMenu](../../ui/NavMenu/): Bilah navigasi atas responsif dan menu laci untuk perangkat seluler
- [Pop](../../ui/Pop/): Komponen petunjuk gelembung mengambang ringan berpenampilan kaca
- [Scroll](../../ui/Scroll/): Wadah bilah gulir tumpang tindih virtual yang ringan
- [Search](../../ui/Search/): Komponen pencarian panel perintah global (mendukung pembaruan tanpa muat ulang saat beralih bahasa)
- [Select](../../ui/Select/): Pemilih gulir turun kaca cair (mendukung pembaruan opsi secara dinamis)
- [Side](../../ui/Side/): Panel laci kaca buram yang tergeser dari kiri atau kanan
- [Tab](../../ui/Tab/): Komponen pengalih tab (mendukung sudut cekung mulus, pembaruan tab, dan persistensi)
- [Timeline](../../ui/Timeline/): Bilah samping lini masa blog dikelompokkan per tahun dan menu laci untuk perangkat seluler
- [Toast](../../ui/Toast/): Baris petunjuk pesan ringan bertumpuk (mendukung mode normal dan kesalahan)
- [Toc](../../ui/Toc/): Panel daftar isi mengambang yang menyorot mengikuti guliran konten

### Tata Letak Konten

- [Code](../../ui/Code/): Wadah tampilan kode terang dengan fitur salin sekali klik
- [H1](../../ui/H1/): Kepala judul bergradien logam dengan perataan tengah
- [Md](../../ui/Md/): Komponen render Markdown ringan dan aman (termasuk tombol salin blok kode terhidrasi)
- [O](../../ui/O/): Subjudul pemisah berlingkaran biru

### Alat JS Murni

- [key](../../ui/key/): Penentuan status input keyboard dan pemicu aksesibilitas
- [lazyMount](../../ui/lazyMount/): Pemuatan lambat berbasis viewport untuk demo atau modul berbiaya tinggi
- [link](../../ui/link/): Pengeblokan tautan se-domain dan penandaan tautan eksternal dengan `_blank`
- [markdown](../../ui/markdown/): Parser Markdown berbasis mesin keadaan tanpa ekspresi reguler beserta filter keamanan
- [math](../../ui/math/): Kompilator TeX ke MathML tanpa ekspresi reguler yang dimuat sesuai kebutuhan
- [outTap](../../ui/outTap/): Pemantauan klik di luar elemen
- [pjax](../../ui/pjax/): Pengalih area utama halaman yang mulus tanpa muat ulang seluruh halaman
- [rx](../../ui/rx/): Wadah nilai reaktif minimalis beserta langganan turunan
- [scrollHide](../../ui/scrollHide/): Menyembunyikan saat menggulir ke bawah, menampilkan saat menggulir ke atas
- [scrollSpy](../../ui/scrollSpy/): Pemantauan posisi judul dokumen saat menggulir
- [store](../../ui/store/): Baca-tulis kunci-nilai yang dipersistensi secara lokal

## Pengujian dan Validasi

Jalankan `bun test` di direktori root repositori untuk menjalankan seluruh rangkaian pengujian, mencakup:

- Penulisan ulang `$i18n` saat kompilasi, pemindaian dependensi, isolasi batas entri `demo/`, dan validasi `.nt`
- Waktu jalankan komponen tanpa kepala, parser Markdown/MathML tanpa ekspresi reguler, serta peralihan multibahasa secara langsung
- Pembuatan distribusi dua langkah (`dl` -> `pub` -> `add`), alur CLI, dan pembuatan situs statis independen

## Konfigurasi Terjemahan

Saat menjalankan `webc tran` atau menyertakan `--tran` dalam perintah pembuatan, terjemahkan entri `.nt` dan dokumen melalui [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

Contoh [i18n.nt](../../i18n.nt) di direktori root repositori:

```nt
-
  dir: ./**/i18n
  from: zh
-
  dir: site/doc
  from: zh
```

- `dir`: Wildcard direktori yang akan dipindai untuk diterjemahkan
- `from`: Kode bahasa sumber
- `to`: Daftar kode bahasa target; jika dikecualikan, terjemahkan ke semua bahasa target bawaan alat

Untuk penjelasan antarmuka setiap subpaket dan daftar lengkap parameter baris perintah, lihat [Dokumentasi CLI](../../pkg/cli/i18n/zh/README.md).
