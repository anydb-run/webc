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

Jalankan `webc add api` untuk menginstal konfigurasi default permintaan situs, kode verifikasi, dan popup login. Setiap modul yang berpartisipasi dalam inisialisasi akan menyimpan `default.js` miliknya sendiri; penginstalan ulang setelah modifikasi lokal akan mempertahankan perubahan tersebut. Penggunaan `--force` akan menimpa modifikasi lokal. Lihat [Inisialisasi Situs Global](https://webc.site/zh/ui/api) untuk detailnya.

Bangun komponen independen dalam dua langkah, lalu unduh ke direktori target.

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

Komponen multibahasa akan bergantung pada impor relatif `$i18n/_.js`. Perintah `webc dl` akan mengompilasi entri komponen, modul JS pendukung yang dirujuk oleh entri, serta makro `$i18n` di dalam `default.js`. Perintah `webc add` secara otomatis menginstal modul ini; untuk instalasi terpisah, gunakan `webc add '$i18n'`. Setelah dipublikasikan ke CDN, modul tersebut berpadanan dengan `$i18n.js`.

### `site [mode]`

Gunakan `webc site app`, `webc site page`, atau `webc site s3` untuk memilih mode pembangunan. Jika diabaikan, mode `page` yang akan dibangun. Di dalam repositori, `bun site` dapat menggantikan `webc site`.

```text
dist/site/
  app/
    index.html
    app.js
  page/
    index.html
    zh/doc/dev/index.html
    a/<hash>.js
    a/<hash>.css
    a/<hash>.json
    c/Copy.js
  s3/
    www/
      index.html
      zh/doc/dev/index.html
      favicon.svg
      robots.txt
      sitemap.xml
    assets/<hash>
    mime.json
```

- `app` cocok untuk WebView seluler. Titik masuk menggunakan rute dalam format `#/zh/doc/dev`. Data halaman, demo, entri, dan dependensi kode semuanya dikemas ke dalam satu file JS. Gaya tertanam dalam paket dan menggunakan font sistem. API bisnis tetap disediakan oleh aplikasi.
- `page` akan menerapkan seluruh direktori `page/` ke direktori root situs. Setiap rute secara default menghasilkan `index.html` di dalam direktorinya. Mengakses `/zh/doc/dev` akan membaca dokumen yang telah dipra-render. Navigasi internal situs memuat JSON sesuai kebutuhan. File 404, RSS, peta situs, ikon, serta paket komponen `/c/` tetap dipertahankan.
- `s3` terlebih dahulu mengunggah objek di bawah `assets/` ke domain sumber daya terpisah sesuai Content-Type yang ditunjukkan dalam `mime.json`, lalu menerapkan `www/`. Domain sumber daya harus mengizinkan pembacaan lintas-domain dari situs utama, dan cakupan cookie situs utama harus mengecualikan domain sumber daya tersebut. File HTML dan SEO tetap berada di situs utama.

Tulis pengaturan publikasi ke `site/site.nt`. Saat beralih mode, cukup kirimkan nama mode.

```nt
out: dist/site
ui_dir: ui
from: zh
publish: publish.js

preview:
  host: 127.0.0.1
  port: 4173

page:
  prefix: /a/

s3:
  prefix: https://assets.example.org/
  extensionless: true
```

- `out` adalah direktori root output yang digunakan bersama oleh ketiga mode. `ui_dir` menentukan direktori pustaka komponen, dan `from` menentukan bahasa sumber.
- `page.prefix` menentukan jalur sumber daya, dengan default `/a/`. Jika diubah menjadi `/static/`, sumber daya juga akan ditulis ke `page/static/`.
- Isi `s3.prefix` dengan domain sumber daya terpisah beserta jalurnya. Ganti domain contoh sebelum publikasi. Atur `s3.extensionless` ke `false` untuk mempertahankan ekstensi asli file.
- Kedua mode web dapat mengatur `ext: .html` untuk mempertahankan ekstensi halaman, serta mengatur `cdn_out` untuk menentukan direktori output sumber daya terpisah. Direktori output diresolusi relatif terhadap direktori kerja dan akan dibersihkan saat proses pembangunan; gunakan direktori khusus.
- Atur `tran: true` di tingkat atas untuk menjalankan penerjemahan inkremental sebelum pembangunan; fitur ini dinonaktifkan secara default.

`publish` menunjuk ke file konfigurasi JS di direktori yang sama dengan `site.nt`, yang akan dimuat saat proses pembangunan. Contoh di bawah membuat Page mengemas dependensi, dan membuat S3 memuat `icode` versi tertentu dari jsDelivr. Jika Page juga menggunakan pemetaan yang sama, tambahkan `page: { importmap }` ke dalam objek ekspor.

```js
const importmap = {
  '@i18n.site/icode/': 'https://cdn.jsdelivr.net/npm/@i18n.site/icode@0.1.5/'
}

export default {
  s3: { importmap }
}
```

- Kunci dalam `importmap` dapat mencocokkan modul secara persis, atau menggunakan awalan paket yang diakhiri `/` untuk mencocokkan sub-paths. Nilai dari pemetaan awalan juga harus diakhiri `/`. Jika pemetaan tidak ditentukan, dependensi lokal yang akan dikemas. App selalu mengemas dependensi.
- Secara default, file hanya disimpan ke disk. Untuk mengunggah saat proses pembangunan, tambahkan `async upload(key, buf, mime)` ke konfigurasi `s3` pada file JS. Tulis `buf` apa adanya ke objek yang sesuai dengan `prefix + key`, dan atur Content-Type ke `mime`. Builder akan menunggu hingga pengunggahan selesai; jika gagal, lemparlah pengecualian. Nilai yang dikembalikan tidak memengaruhi penamaan.
- Nama sumber daya berasal dari hash konten akhir. Builder pertama-tama memproses file yang dirujuk, kemudian menulis ulang referensi dan menghitung hash file tingkat atas. Jika chunk membentuk siklus, proses pembangunan akan gagal dan menampilkan rantai referensi.

```sh
webc site app
webc site page --preview
webc site s3
```

- `--conf` atau `-c` menentukan file konfigurasi situs; secara default, `site/site.nt` yang akan dibaca.
- `--preview` memulai layanan pratinjau setelah proses pembangunan. Alamat yang dipantau ditentukan oleh `preview.host` dan `preview.port`.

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

## Antarmuka pemrograman

Setiap modul subperintah berada di `@webc.site/cli/cmd/`. Fungsi yang di ekspor secara default menerima objek opsi atau parameter berdasarkan posisi, dengan nama parameter berupa bentuk snake-case dari opsi baris perintah yang bersesuaian.

- `cmd/new.js`: `new(name, cwd = process.cwd(), ui_dir = 'ui', from_lang = 'zh')`, membuat direktori komponen dan mengembalikan jalur absolutnya.
- `cmd/dev.js`: `dev({ comp, cwd, ui_dir, site_dir, conf, from_lang, ext, cache_dir, port, host })`, dengan nilai default `comp` kosong, `port` sebesar `3000`, dan `host` sebesar `127.0.0.1`. Mengembalikan `{ web, url }`; pada mode seluruh situs, hasil juga mencakup `conf` yang telah dinormalisasi.
- `cmd/dl.js`: `dl({ ui_dir, cwd, from_lang, out, tran })`, dengan output default `dist/dl`, mengembalikan `{ out_dir, comp_li, manifest }`.
- `cmd/pub.js`: `pub({ dl_dir, cwd, out, name, version })`, secara default membaca `dist/dl` dan menghasilkan output ke `dist/pub`. Nama paketnya `@webc.site/ui`, mengembalikan `{ out_dir, name, version, comp_li }`.
- `cmd/add.js`: `add({ comp_li, cwd, from, out, lang_li, force, fetchFn, cdn_li })`, dengan sumber default `@webc.site/ui` dan output `src/ui`. `fetchFn` dapat menggantikan permintaan jaringan, sedangkan `cdn_li` menentukan daftar host CDN. Mengembalikan `{ comp_li, written_li, skipped_li, kept_li, pkg_path, pkg_added, pkg_upgraded, out_dir }`.
- `cmd/i18n.js`: `i18n({ dir_li, cwd, from_lang, mode, suffix, out, s3, tran, api, to_li, include_demo })`, secara default memindai `['ui']`, menggunakan mode `prod`, dan menghasilkan output ke `dist/i18n`. Mengembalikan `{ manifest, lang_map, asset_li, diag_li }`.
- `cmd/tran.js`: `tran({ cwd, conf, dir_li, from_lang, to_li, api, api_conf, jobs, theirs, clear, check, plain, quiet, retry, on_progress })`. Jika `clear` bernilai true, fungsi mengembalikan `{ cleared }`; jika tidak, mengembalikan hasil terjemahan SDK. `on_progress(ev)` menerima peristiwa progres yang berisi bidang `kind`, `done`, `total`, `hit`, `fail`, `out`, dan `msg`. Modul ini juga mengekspor `progressRender(plain, out)`, yang mengembalikan fungsi pemroses render progres.
- `cmd/site.js`: `site(cwd)` mengembalikan tugas pembuatan situs yang telah dikonfigurasi dengan fungsi pemroses terjemahan dan fungsi publikasi komponen. Tugas ini dapat dilanjutkan dengan pengaturan berantai, lalu memanggil `build()`.

Nilai default opsi terpusat di `@webc.site/cli/const.js`, termasuk `DEFAULT_UI_DIR`, `DEFAULT_FROM`, `DEFAULT_OUT`, `DEFAULT_DL_OUT`, `DEFAULT_PUB_OUT`, `DEFAULT_DEST`, `DEFAULT_PKG`, `DEFAULT_SUFFIX`, dan `DEFAULT_RETRY`.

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

Saat menjalankan `webc i18n --s3`, paket bahasa diunggah berdasarkan hash konten melalui [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up). Gunakan `--suffix` untuk menentukan apakah akan menulis ke objek dengan ekstensi atau tanpa ekstensi.
