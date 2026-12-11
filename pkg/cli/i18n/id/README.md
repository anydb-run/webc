# @webc.site/cli

Alat baris perintah `webc` yang bertanggung jawab untuk pembuatan kerangka kerja komponen, debugging pembaruan panas, pembangunan komponen Web mandiri dua langkah, pengunduhan dan instalasi komponen tanpa npm, kompilasi terjemahan multibahasa, serta pembangunan situs tampilan statis.

Setiap subperintah juga diekspor sebagai modul berdasarkan jalur, sehingga dapat dipanggil secara terprogram dalam skrip Node atau Bun.

## Instalasi

Instal alat baris perintah global (harus menginstal [Bun](https://bun.sh/) terlebih dahulu):

```sh
bun i -g @webc.site/cli
```

## Penggunaan

Buat dan pratinjau satu komponen atau tampilkan seluruh situs:

```sh
# Buat komponen, gaya, entri terjemahan, dan templat demo di bawah ui/Alert
webc new Alert

# Jalankan server pengembangan untuk situs tampilan seluruh pustaka
webc dev

# Jalankan server debugging untuk satu komponen
webc dev Copy
```

Bangun komponen mandiri tanpa dependensi npm dalam dua langkah, lalu unduh ke direktori tujuan:

```sh
# Langkah pertama: Kompilasi ui/ menjadi komponen yang dapat dibaca, menggunakan jalur relatif, dan tanpa dependensi npm yang dapat diunduh (dist/dl)
webc dl

# Langkah kedua: Dari dist/dl, hasilkan produk terkompresi yang dapat diimpor secara daring melalui URL untuk rilis CDN/npm (dist/pub)
webc pub

# Unduh Copy beserta komponen dependensinya dari CDN npm default ke src/ui (tanpa mengubah package.json)
webc add Copy

# Unduh hanya bahasa yang diperlukan, dengan sumber atau direktori output yang dapat disesuaikan
webc add I18n --lang zh,en -o public/ui --src https://example.com/c/Copy.js
```

Terjemahkan dan bangun situs tampilan atau paket bahasa:

```sh
# Validasi sintaks .nt dan jalankan terjemahan inkremental melalui @i18n.site/sdk
webc tran

# Hanya kompilasi paket bahasa ke dist/i18n
webc i18n

# Bangun situs tampilan mandiri (secara sinkron mengekspor paket komponen online /c/ dan paket bahasa demo yang dimuat lambat per komponen), dapat memulai pratinjau lokal
webc site --preview
```

## Parameter baris perintah

### `new <name>`

Buat kerangka kerja komponen fungsional murni di direktori komponen yang ditentukan, sekaligus membuat `i18n/<from>/README.md`, `i18n/<from>/_.nt`, `demo/_.js`, `demo/_.styl`, dan `demo/i18n/<from>/_.nt`.

- `<name>`: Parameter posisi wajib, nama komponen
- `--ui-dir`: Direktori root pustaka komponen, default `ui`
- `--from`: Kode bahasa sumber, default `zh`

### `dev [comp]`

Mulai server pengujian isolasi komponen tunggal atau server pengembangan situs tampilan.

- `[comp]`: Nama komponen opsional; jika dihilangkan, jalankan layanan tampilan seluruh situs
- `--ui-dir`: Direktori root pustaka komponen, default `ui`
- `--site-dir`: Direktori kode sumber situs demo, default `site`
- `--conf, -c`: jalur file konfigurasi situs, secara default membaca `<site-dir>/site.nt`
- `--from`: Kode bahasa sumber, default `zh`
- `--ext`: menimpa ekstensi rute situs
- `--port`: Port debugging Web, default `3000`
- `--host`: Alamat host yang didengarkan, default `127.0.0.1`

### `dl`

Pembangunan langkah pertama: Kompilasi direktori komponen menjadi direktori ESM mandiri yang dapat dibaca dan tanpa dependensi npm (`<Comp>/_.js`, `<Comp>/_.css`, `<Comp>/i18n/<lang>.js`, runtime bersama `_/` dan `manifest.json`).

- `--ui-dir`: Direktori root pustaka komponen, default `ui`
- `--from`: Kode bahasa sumber, default `zh`
- `--out`: Direktori output, default `dist/dl`
- `--tran`: Jalankan terjemahan inkremental `tran` sebelum pembangunan, default `false`

### `pub`

Pembangunan langkah kedua: Hanya membaca direktori output `dl` untuk menghasilkan paket rilis dua lapis yang berisi `<Comp>.js` terkompresi di direktori root (CSS inline, `svg/<hash>.js` yang dihapus duplikatnya dan dipisahkan, `i18n/<Comp>/<lang>.js` per komponen) serta subdirektori `dl/`.

- `--dl`: Direktori hasil pembangunan langkah pertama, default `dist/dl`
- `--out`: Direktori output paket rilis, default `dist/pub`
- `--name`: Nama paket `package.json` yang dihasilkan, default `@webc.site/ui`
- `--ver`: Tentukan nomor versi paket; jika dihilangkan, baca `package.json` dari direktori kerja saat ini atau gunakan `0.1.0` sebagai cadangan

### `add <comp..>`

Unduh komponen tanpa dependensi npm dan dependensi transitif dari produk `dl` langkah pertama ke direktori tujuan, tanpa mengubah `package.json` host, serta pertahankan `cache.csv` di direktori output untuk melindungi file yang diubah secara manual di lokal (jika ditemukan modifikasi lokal, secara default akan dilewati dan tidak ditimpa).

- `<comp..>`: Parameter posisi wajib, mendukung nama komponen (`Copy`), nama paket terkuantisasi (`@scope/pkg@ver/Comp`), atau URL daring
- `--from, --src`: sumber komponen, mendukung nama paket npm, direktori lokal, atau alamat HTTP jarak jauh, secara default `@webc.site/ui`
- `-o, --out`: Direktori tujuan penulisan, default `src/ui`
- `--lang`: Tentukan daftar kode bahasa yang akan diunduh (bahasa sumber selalu dipertahankan; jika dihilangkan, semua bahasa yang tersedia akan diunduh)
- `--force`: Paksa menimpa jika terdapat file yang diubah secara manual di lokal, default `false`

### `site`

Bangun situs tampilan komponen statis yang dapat dipublikasikan, menghasilkan HTML multibahasa, `/ls/<lang>.json`, paket bahasa demo komponen mandiri `/i18n/demo/<Comp>/<lang>.js`, serta paket rilis komponen online `/c/`.

- `--ui-dir`: Direktori root pustaka komponen, default `ui`
- `--site-dir`: Direktori kode sumber situs demo, default `site`
- `--conf, -c`: jalur file konfigurasi situs, secara default membaca `<site-dir>/site.nt`
- `--from`: Kode bahasa sumber, default `zh`
- `--ext`: ekstensi tautan rute (misalnya `.html` atau string kosong)
- `--out`: Direktori output, default `dist/site`
- `--suffix`: Akhiran nama file paket bahasa dengan hash konten, default `.js`
- `--s3`: mengunggah paket bahasa produksi situs utama ke penyimpanan objek melalui [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up), secara default `false`
- `--tran`: sebelum membangun, jalankan terjemahan inkremental `tran` (jika ada `i18n.nt` di direktori root, lakukan terjemahan penuh sesuai aturannya), secara default `false`
- `--preview`: setelah membangun, mulai layanan pratinjau HTTP lokal (termasuk fallback 404), secara default `false`
- `--port`: Port pratinjau lokal, default `4173`
- `--host`: Alamat host pratinjau lokal, default `127.0.0.1`

### `i18n`

Pindai semua entri komponen dalam direktori, lalu kompilasi dan hasilkan paket bahasa untuk mode pengembangan berdasarkan modul komponen atau mode produksi dengan hash konten.

- `--dir`: Larik direktori yang akan dipindai, default `['ui']`
- `--from`: Kode bahasa fallback, default `zh`
- `--mode`: Mode kompilasi, mendukung `prod` dan `dev`, default `prod`
- `--suffix`: Akhiran nama file paket produksi; jika diatur ke string kosong, output akan menggunakan nama hash murni, default `.js`
- `--out`: Direktori output lokal, default `dist/i18n`
- `--s3`: Unggah paket bahasa produksi ke penyimpanan objek dan tulis tautan yang dikembalikan ke `lang_map`, default `false`
- `--tran`: Panggil `tran` untuk menerjemahkan entri sebelum kompilasi, default `false`
- `--include-demo`: Apakah menyertakan entri di direktori `demo`, default `false`

### `tran`

Pertama, gunakan [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile) untuk memvalidasi sintaks `.nt` satu lapis dan variabel interpolasi, lalu panggil [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk) untuk menerjemahkan entri dan dokumentasi.

- `--dir`: Larik direktori yang akan diterjemahkan; jika kosong dan terdapat `i18n.nt`, proses akan dijalankan sesuai aturan file konfigurasi.
- `-c, --conf`: Tentukan path file konfigurasi tugas.
- `--from`: Kode bahasa sumber, default `zh`
- Menentukan larik kode bahasa target, mendukung pemisahan dengan koma atau pengiriman parameter berulang
- `--api-conf`: jalur file konfigurasi antarmuka model (secara default membaca `I18N_API_CONF` atau direktori konfigurasi sistem `i18n.site/api.nt`)
- Batas atas paralelisme terjemahan global
- --theirs: Saat ada penanda konflik Git, utamakan sisi yang digabungkan, default `false`
- --purge: Mengosongkan cache terjemahan di direktori target dan keluar, tidak memanggil API terjemahan, default `false`
- `--check`: Menjalankan validasi struktur `.nt` sebelum penerjemahan, dapat dilewati dengan `--no-check`, default `true`
- `--plain`: Memaksa output kemajuan terjemahan per baris, secara default bilah kemajuan akan diperbarui secara otomatis di terminal, default `false`
- `--quiet`: Menonaktifkan output progres terjemahan waktu nyata, default `false`
- `--retry`: jumlah ronde retry penerjemahan ulang otomatis ketika sebagian file gagal, default `3`

## File konfigurasi

### Konfigurasi tugas terjemahan `i18n.nt`

Saat menjalankan `webc tran` dan `--dir` tidak ditentukan, cari `i18n.nt` di direktori kerja:

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- dir: Jalur direktori `i18n` yang akan dipindai atau pola wildcard
- from: Kode bahasa sumber
- to: Daftar kode bahasa target, jika tidak ditentukan, terjemahkan ke semua bahasa yang didukung

Konfigurasi antarmuka model `api.nt`, tabel terminologi `i18n.term.nt`, dan mekanisme cache terjemahan dikelola secara terpusat oleh [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

### Variabel lingkungan untuk pengunggahan ke penyimpanan objek

Saat `--s3` diaktifkan, paket bahasa diunggah berdasarkan hash konten melalui [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up), dan `--suffix` menentukan apakah objek yang ditulis memiliki ekstensi atau tidak.
