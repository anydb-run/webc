# webc

Sistem komponen fungsional tanpa framework untuk Web dan Lynx beserta pipeline alat build.

Setiap komponen disimpan dalam direktori mandiri yang berisi sumber kode, gaya, entri multibahasa, dan titik masuk pratinjau; tahap build mendukung output produk ESM native dengan nol dependensi npm, yang dapat diunduh dan dimodifikasi langsung atau diimpor melalui URL online `import`.

Berbasis [oxc-parser](https://www.npmjs.com/package/oxc-parser), panggilan `$i18n` ditulis ulang pada tahap kompilasi menjadi akses paket bahasa berbasis indeks posisi, sehingga saat pengalihan bahasa, teks antarmuka diperbarui di tempat tanpa perlu memuat ulang halaman.

Pada tahap pengembangan, entri dimuat secara on-demand per komponen dengan dukungan hot update; paket rilis independen memuat bahasa yang sesuai secara on-demand per komponen; build situs lengkap menggabungkan per bahasa menjadi file hash konten, dengan opsi diunggah ke object storage atau ditulis ke direktori lokal.

## Panduan Pengembangan

- [Alur Pengembangan Komponen](./dev.md): Arsitektur reutilisasi empat lapis, pembuatan scaffolding, penulisan logika, dan alur penerimaan
- [Spesifikasi Desain Gaya dan Seamless](./styl.md): Sistem dasar `Lg`/`Bg`/`Btn`, pencegahan konflik nama kelas, dan spesifikasi liquid glass
- [Panduan Penulisan Demo dan Debugging](./demo.md): Pratinjau tanpa backend, hot reload, dan daftar penerimaan peramban
- [Spesifikasi Multibahasa dan Dokumentasi saat Kompilasi](./i18n.md): Format entri, makro `$i18n`, pembaruan reaktif sumber data dinamis, dan terjemahan
- [Panduan Debugging Multi-Platform Lynx](./lynx.md): Pemetaan primitif dual-platform, penanganan kompatibilitas CSS otomatis, hot reload SSE, dan pratinjau desktop/perangkat nyata

## Installasi

Instalasi global alat CLI (perlu menginstal [Bun](https://bun.sh/) terlebih dahulu):

```sh
bun i -g @webc.site/cli
```

Saat mengembangkan di repositori ini, setelah menginstal dependensi, Anda dapat menjalankan dengan cepat melalui skrip:

```sh
bun i
bun dev
bun test
```

## Penggunaan

Membuat komponen, memulai pratinjau situs display, build dua langkah paket komponen independen, lalu mengunduh ke proyek konsumen:

```sh
# Buat kerangka komponen baru
webc new Alert

# Jalankan pratinjau situs tampilkan semua komponen (akses peramban ke http://127.0.0.1:3000)
webc dev

# Jalankan debugging terisolasi untuk satu komponen (akses peramban ke http://127.0.0.1:3000)
webc dev Copy

# Jalankan alur build dan debugging real-time dual-platform Web + Lynx
webc dev Copy --lynx

# Buka juga jendela Lynxtron desktop sekaligus mengaktifkan hot reload
webc dev Copy --desktop

# Build dan pratinjau lokal situs tampilkan statis independen
webc site --preview

# Langkah 1: Build komponen yang dapat dibaca, tanpa dependensi npm, dan dapat diunduh ke dist/dl
webc dl

# Langkah 2: Dari dist/dl, build paket dua lapisan untuk referensi URL online dan publikasi npm ke dist/pub
webc pub

# Unduh komponen beserta dependensinya dari CDN atau direktori lokal tanpa dependensi npm ke src/ui (tanpa mengubah package.json)
webc add Copy Toast -o src/ui

# Build aset produksi situs lengkap dan paket bahasa hash konten
webc build --target all
```

Produk build langkah dua juga dapat diimpor langsung melalui URL online di browser atau kode frontend:

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
```

## Pratinjau dan Debugging Lynx

Setelah menjalankan `webc dev <nama_komponen> --lynx`, terminal akan memulai layanan pengembangan Web dan layanan bundle Lynx secara bersamaan:

- `http://127.0.0.1:3000` adalah halaman pratinjau Web untuk komponen ini, dapat langsung dibuka di peramban untuk mencocokkan gaya dan interaksi.
- `http://127.0.0.1:3001/main.lynx.bundle` adalah artefak biner khusus untuk mesin render native Lynx, akses peramban reguler akan langsung mengunduh file, harus dimuat oleh kontainer Lynx untuk pratinjau:
  - Lynxtron desktop (mendukung channel SSE `/_webc_reload` untuk refresh otomatis, lihat entry host di [main.js](../../desktop/lynxtron/main.js)):
    - Pada penggunaan pertama, instal dependensi host desktop terlebih dahulu: `cd desktop/lynxtron && bun i @lynx-js/lynxtron`
    - Selanjutnya langsung jalankan `webc dev Copy --desktop` (atau eksekusi `bun dev Copy --desktop` di dalam repositori) untuk secara otomatis membuka jendela desktop
    - Jika layanan `--lynx` sudah berjalan, Anda juga dapat memulai secara manual dan terhubung: `WEBC_LYNX_URL=http://127.0.0.1:3001/main.lynx.bundle desktop/lynxtron/node_modules/.bin/lynxtron desktop/lynxtron`
  - Lynx Explorer di ponsel atau emulator: buka alamat LAN yang juga dicetak di terminal `http://<IP_LAN>:3001/main.lynx.bundle` (perangkat nyata tidak dapat menggunakan `127.0.0.1`), atau buat QR code dari alamat LAN untuk pratinjau dengan scan.
- Saat build ke target `lynx`, toolchain akan memuat adapter secara dinamis sesuai target, meng-expand shorthand `inset` menjadi positioning empat sisi dan menghapus properti `-webkit-*`, Web progressive enhancement, serta selektor `:focus-within` / `::-webkit-*` yang tidak didukung Lynx, menghasilkan bundle tanpa peringatan, detail lihat [Panduan Debugging Multi-Platform Lynx](./lynx.md).

## Struktur paket

- [@webc.site/cli](../../pkg/cli/): Alat baris perintah, mengintegrasikan scaffolding, debugging, terjemahan, build dua langkah, unduhan npm nol, dan alur packaging situs penuh
- [@webc.site/compile](../../pkg/compile/): Compiler AST untuk `$i18n`, pemindaian dependensi impor, dan validator kompilasi paket bahasa `.nt`
- [@webc.site/i18n](../../pkg/i18n/): Manajemen status multibahasa, bus global lintas instans, broadcast lintas tab, dan loader runtime dual-platform
- [@webc.site/rsbuild](../../pkg/rsbuild/): Plugin [Rsbuild](https://rsbuild.dev/) untuk mengonfigurasi build Web dan [Lynx](https://lynxjs.org/) secara terpadu, pemuatan adapter dinamis sesuai target, handler kompatibilitas CSS Lynx, dan middleware situs tampilkan
- [@webc.site/web](../../pkg/web/): Primitif node peramban berbasis `classList`, `<button>` native, `AbortController`, dan listener pasif, clipboard, dan virtual scroll bar
- [@webc.site/lynx](../../pkg/lynx/): Primitif node selaras dual-platform berbasis Lynx Element PAPI (termasuk pemetaan kelas status dual-platform) dan jembatan dual-thread utama-backend

## Direktori komponen

- `ui/<nama_modul>/`: Semua modul first-class yang dapat dirujuk dan diunduh secara independen diratakan secara seragam di bawah [ui/](../../ui/):
  - Utilitas JS murni (penamaan camelCase kecil, seperti [key](../../ui/key/), [outTap](../../ui/outTap/), [route](../../ui/route/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [store](../../ui/store/)): Hanya berisi `_.js` dan `i18n/<bahasa>/README.md`, tanpa `_.styl` dan `demo/`, cara instalasi dan dokumentasi dapat dilihat langsung di situs tampilkan
  - Gaya dasar (`Lg`, `Bg`, `Btn`): `_.js` hanya mengimpor `_.styl` dan gaya dasar yang diandalkan, tidak bergantung pada `@webc.site/web`
  - Komponen interaksi dan tipografi (penamaan PascalCase): Berisi `_.js`, `_.styl`, `i18n/<bahasa>/README.md`, dan `demo/`, mengekspor interface mount fungsi murni `(dom, ...args) => unmount`
  - `i18n/<bahasa>/_.nt`: Entri key-value datar satu lapisan, mendukung interpolasi template [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)
  - `demo/`: Entry pratinjau independen, diabaikan otomatis saat build paket unduhan independen, modul JS murni tidak menyediakan demo
- `site/`: Lapisan perakit situs tampilkan komponen, lihat [site/](../../site/), hanya mempertahankan routing, pengambilan data `/ls` dan `/doc`, serta kerangka halaman, interaksi dan status umum sepenuhnya di-reuse dari `ui/`

## Komponen bawaan

### Gaya Dasar

- [Bg](../../ui/Bg/): Latar kanvas cahaya lembut sutra seamless
- [Btn](../../ui/Btn/): Sistem tombol terpadu liquid glass
- [Lg](../../ui/Lg/): Material dasar dan design token liquid glass

### Komponen Interaksi

- [Back](../../ui/Back/): Tombol kembali kaca buram bulat
- [Box](../../ui/Box/): Kotak modal (mendukung overlay, tombol tutup, dan tutup dengan Esc)
- [Card](../../ui/Card/): Kartu dan daftar kaca buram seamless
- [Copy](../../ui/Copy/): Komponen tombol ikon salin satu klik (dengan tooltip dan reset otomatis)
- [I18n](../../ui/I18n/): Tombol pengalih multibahasa dan dialog pemilihan virtual scroll
- [Nav](../../ui/Nav/): Bilah navigasi transparan mengambang sticky
- [Pop](../../ui/Pop/): Komponen tooltip gelembung mengambang gaya kaca ringan
- [Scroll](../../ui/Scroll/): Kontainer virtual scroll bar overlay dual-platform ringan
- [Search](../../ui/Search/): Komponen pencarian command panel global (mendukung pembaruan tanpa refresh saat pengalihan bahasa)
- [Select](../../ui/Select/): Dropdown pilihan liquid glass (mendukung pembaruan opsi dinamis)
- [Tab](../../ui/Tab/): Komponen pengalih tab (mendukung sudut cekung seamless dan persistensi)
- [Toast](../../ui/Toast/): Bar pesan stack ringan (mendukung status normal dan error)

### Konten Tipografi

- [Code](../../ui/Code/): Kontainer tampilkan kode terang dan salin satu klik
- [H1](../../ui/H1/): Header judul gradient metal terpusat
- [Md](../../ui/Md/): Komponen render Markdown aman dan ringan
- [O](../../ui/O/): Sub-judul bagian cincin biru

### Utilitas JS Murni

- [key](../../ui/key/): Deteksi status input keyboard dan pemicuan aksesibilitas
- [outTap](../../ui/outTap/): Listener klik di luar elemen
- [route](../../ui/route/): Routing single-page ringan berbasis History API
- [rx](../../ui/rx/): Kontainer nilai reaktif minimal dan langganan turunan
- [scrollHide](../../ui/scrollHide/): Sembunyikan saat scroll ke bawah, tampilkan saat scroll ke atas
- [store](../../ui/store/): Baca-tulis key-value persisten lokal

## Pengujian dan Validasi

Jalankan `bun test` di direktori akar repositori untuk menjalankan suite pengujian penuh, mencakup:

- Penulisan ulang `$i18n` saat kompilasi, pemindaian dependensi, dan validasi `.nt`
- Runtime komponen headless dual-platform Web dan Lynx (termasuk pengalihan bahasa lintas thread dan persistensi kelas status)
- Gerbang packaging nol peringatan bundle `main.lynx.bundle` Lynx untuk seluruh komponen `ui/`
- Build distribusi dua langkah (`dl` -> `pub` -> `add`), alur CLI, dan build situs tampilkan statis independen

## Konfigurasi terjemahan

Saat mengeksekusi `webc tran` atau meneruskan `--tran` ke perintah build, terjemah entri `.nt` dan dokumentasi melalui [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

Contoh [i18n.nt](../../i18n.nt) di direktori akar repositori:

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir`: Wildcard direktori yang akan dipindai dan diterjemahkan
- `from`: Kode bahasa sumber
- `to`: Daftar kode bahasa target, jika diabaikan maka diterjemahkan ke semua bahasa target bawaan alat

Penjelasan interface masing-masing sub-paket dan daftar parameter baris perintah lengkap, lihat [Dokumentasi CLI](../../pkg/cli/i18n/zh/README.md).
