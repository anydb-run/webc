# webc

Sistem komponen fungsional tanpa framework untuk Web dan Lynx beserta pipeline alat build.

Setiap komponen disimpan dalam direktori mandiri yang berisi sumber kode, gaya, entri multibahasa, dan titik masuk pratinjau; tahap build mendukung output produk ESM native dengan nol dependensi npm, yang dapat diunduh dan dimodifikasi langsung atau diimpor melalui URL online `import`.

Berbasis [oxc-parser](https://www.npmjs.com/package/oxc-parser), panggilan `$i18n` ditulis ulang pada tahap kompilasi menjadi akses paket bahasa berbasis indeks posisi, sehingga saat pengalihan bahasa, teks antarmuka diperbarui di tempat tanpa perlu memuat ulang halaman.

Pada tahap pengembangan, entri dimuat secara on-demand per komponen dengan dukungan hot update; paket rilis independen memuat bahasa yang sesuai secara on-demand per komponen; build situs lengkap menggabungkan per bahasa menjadi file hash konten, dengan opsi diunggah ke object storage atau ditulis ke direktori lokal.

## Installasi

Instalasi global alat CLI (perlu menginstal [Bun](https://bun.sh/) terlebih dahulu):

```sh
bun i -g @webc.site/cli
```

## Penggunaan

Membuat komponen, memulai pratinjau situs display, build dua langkah paket komponen independen, lalu mengunduh ke proyek konsumen:

```sh
# Buat kerangka komponen baru
webc new Alert

# Mulai pratinjau situs display semua komponen
webc dev

# Mulai debug komponen tunggal terisolasi (opsional: aktifkan aliran debug Lynx)
webc dev Copy --lynx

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

## Struktur paket

- [@webc.site/cli](https://www.npmjs.com/package/@webc.site/cli): Alat CLI yang mengintegrasikan kerangka, debug, terjemahan, build dua langkah, unduhan tanpa npm, dan alur pengemasan situs lengkap
- [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile): Kompiler AST abstrak `$i18n`, pemindai dependensi impor, dan validator kompilasi paket bahasa `.nt`
- [@webc.site/i18n](https://www.npmjs.com/package/@webc.site/i18n): Pengelolaan status multibahasa, bus antarinstans global, broadcasting lintas tab, dan pemuat runtime dual-end
- [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild): Plugin [Rsbuild](https://rsbuild.dev/) untuk konfigurasi build Web dan [Lynx](https://lynxjs.org/) terpadu beserta middleware situs display
- [@webc.site/web](https://www.npmjs.com/package/@webc.site/web): Primitif operasi node native browser, injeksi gaya, pengikatan event, clipboard, dan scroll bar virtual
- [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx): Primitif node terpadu dual-end berbasis Lynx Element PAPI dan jembatan dual-thread utama-backend
- [@webc.site/rx](https://www.npmjs.com/package/@webc.site/rx): Kontainer nilai responsif murni fungsi minimal dan primitif langganan turunan

## Direktori komponen

Setiap komponen berada di `ui/<nama komponen>/`, memuat semua sumber daya runtime dan dokumentasi secara mandiri:

- `_.js`: Titik masuk utama komponen, mengekspor fungsi mount `(dom, ...args) => unmount`
- `_.styl`: Gaya [Stylus](https://stylus-lang.com/), ditulis di bawah scope class root komponen, tanpa `@import` lintas komponen
- `i18n/<bahasa>/_.nt`: Entri key-value datar satu lapisan, mendukung interpolasi template [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)
- `i18n/<bahasa>/README.md`: Dokumentasi komponen, baris pertama judul digunakan untuk ringkasan indeks situs display
- `demo/`: Titik masuk pratinjau independen, diabaikan secara otomatis saat build paket unduhan independen

## Komponen bawaan

- [Box](https://atomgit.com/anydb/webc/tree/main/ui/Box): Kartu kontainer dengan label dan deskripsi multi-baris
- [Copy](https://atomgit.com/anydb/webc/tree/main/ui/Copy): Tombol salin satu klik, dengan indikasi status dan reset otomatis
- [I18n](https://atomgit.com/anydb/webc/tree/main/ui/I18n): Selektor bahasa dropdown
- [Scroll](https://atomgit.com/anydb/webc/tree/main/ui/Scroll): Kontainer scroll bar mengambang kustom lintas platform
- [Tab](https://atomgit.com/anydb/webc/tree/main/ui/Tab): Panel tab pengalih status
- [Toast](https://atomgit.com/anydb/webc/tree/main/ui/Toast): Notifikasi ringan di atas, mendukung penutupan otomatis, penggantian antrean, dan keluar dengan menekan Esc

## Konfigurasi terjemahan

Saat mengeksekusi `webc tran` atau meneruskan `--tran` ke perintah build, terjemah entri `.nt` dan dokumentasi melalui [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

Contoh `i18n.nt` di direktori root repositori:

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

Untuk penjelasan antarmuka tiap sub-paket dan daftar parameter CLI lengkap, lihat dokumentasi [@webc.site/cli](https://www.npmjs.com/package/@webc.site/cli).
