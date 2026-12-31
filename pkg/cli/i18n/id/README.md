# @webc.site/cli

`webc` adalah alat baris perintah yang bertanggung jawab atas pembuatan scaffolding komponen, pengujian hot reload, pembangunan komponen Web independen dua langkah, sinkronisasi komponen berbasis Git dan soft link jalur relatif, kompilasi terjemahan multibahasa, serta pembangunan situs statis untuk presentasi.

Skrip build menggunakan antarmuka situs melalui `@webc.site/site`. Konfigurasi pemeriksaan proyek diimpor dari `@webc.site/cli/knip.js`.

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

Membangun komponen independen dua langkah, atau mensinkronkan komponen soft link dari repositori `webc` di direktori parent.

```sh
# Langkah pertama: Kompilasi ui/ menjadi komponen yang dapat diunduh, dapat dibaca, menggunakan jalur relatif, dan mempertahankan dependensi eksternal yang diperlukan (dist/dl)
webc dl

# Langkah kedua: Dari dist/dl, hasilkan produk terkompresi yang dapat diimpor secara daring melalui URL untuk rilis CDN/npm (dist/pub)
webc pub

# Kloning atau memperbarui ../webc di direktori parent, memindai referensi proyek lalu membuat soft link komponen beserta dependensi transitifnya ke ext/webc
webc add

# Membuat soft link eksplisit untuk komponen tertentu, atau melewati git pull untuk menggunakan repositori lokal
webc add Copy --no-pull
```

Terjemahkan dan bangun situs tampilan atau paket bahasa:

```sh
# Validasi sintaks .nt dan jalankan terjemahan inkremental melalui @i18n.site/sdk
webc tran

# Hanya kompilasi paket bahasa ke dist/i18n
webc i18n

# Build dan pratinjau situs statis
webc site --preview
```

## Parameter baris perintah

### Buat situs

```sh
webc init demo --pages home,doc,blog,about
cd demo
bun install
bun run add
bun run check
bun run build
```

Gunakan `--local /path/to/webc` untuk menautkan paket alat lokal. Komponen ditautkan secara lunak dari kode sumber yang sama; saat luring, jalankan `bun run add --no-pull`. Jika memerlukan daftar komponen dan halaman detail, tambahkan `ui` ke `--pages`. Komponen baru secara default berstatus draf; Anda dapat men-debugnya terlebih dahulu dengan `webc dev Alert`.

### `new <name>`

Huruf awal menentukan jenis scaffolding. Direktori yang sudah ada tidak akan ditimpa.

- `webc new motionCurve` menggunakan penamaan camel case, menghasilkan entri script murni `_.js` serta `i18n/<from>/README.md` yang penerbitannya ditunda.
- `webc new Alert` menggunakan penamaan Pascal case, menghasilkan entri komponen, gaya, dokumen penjelasan, entri istilah komponen, dan demo independen.

- `<name>`: Parameter posisi wajib, nama komponen
- `--ui-dir`: Direktori root pustaka komponen, default `ui`
- `--from`: Bahasa sumber, secara default mengikuti `from` situs, jika belum dikonfigurasi gunakan `zh`
- `--cat`: Nama kategori yang ditulis ke `site/compGroup.js`. Secara default, utilitas camelCase kecil dimasukkan ke `cat_js`, sedangkan komponen PascalCase ke `cat_ui`. Adaptor `.api` mengikuti komponen dengan nama yang sama.

### `check`

`webc check` dan hook commit berbagi pemeriksaan unit gaya, konvensi kode, dependensi komponen, soft link, dan Knip. Situs demonstrasi komponen akan memeriksa apakah komponen publik beserta demonya bergantung pada draf. Saat membuat maupun memeriksa komponen, array `GROUP_LI` di `site/compGroup.js` dibaca; nama di dalam komentar tidak dihitung sebagai pendaftaran.

- `import-cycle` menampilkan siklus tertutup yang dibentuk oleh impor statis dan re-eksport. Impor dinamis, pemanggilan `require`, serta sumber daya yang dibaca berdasarkan teks atau alamat aslinya tidak ikut dinilai.
- `import-layer` menandai referensi lintas lapisan. Komponen tidak boleh merujuk ke situs, backend, atau alat build; situs tidak boleh merujuk langsung ke backend; dan paket utilitas tidak boleh merujuk ke proyek situs maupun backend. Batas ini juga berlaku untuk impor dinamis.

`knip.config.js` di direktori akar proyek mengimpor konfigurasi bersama dari `@webc.site/cli/knip.js`. `siteKnip(import.meta.dirname)` mendaftarkan entri build yang benar-benar ada dan tampilan yang diaktifkan oleh rute. Knip mengidentifikasi test melalui `bun test` di `package.json`. Komponen dan entri demo baru dicantumkan sebagai modul independen setelah tampilan komponen diaktifkan. Fungsi utilitas tetap harus memiliki pemanggil aktual.

### `dev [comp]`

Mulai server pengembangan isolasi untuk satu komponen atau situs tampilan. Jika `--from` tidak diberikan, bahasa sumber situs akan digunakan; pustaka komponen independen secara default menggunakan `zh`.

- `[comp]`: Nama komponen opsional; jika dihilangkan, jalankan layanan tampilan seluruh situs
- `--ui-dir`: Direktori root pustaka komponen, default `ui`
- `--site-dir`: Direktori kode sumber situs demo, default `site`
- `--conf, -c`: jalur file konfigurasi situs, secara default membaca `<site-dir>/site.nt`
- `--from`: Bahasa sumber, secara default mengikuti `from` situs, jika belum dikonfigurasi gunakan `zh`
- `--port`: Port debugging Web, default `3000`
- `--host`: Alamat host yang didengarkan, default `127.0.0.1`

### `dl`

Status rilis ditentukan berdasarkan `i18n/<from>/README.md` sesuai bahasa sumber. Komponen dengan `publish: false` tidak akan dimasukkan ke dalam paket unduhan. Jika komponen publik secara langsung atau tidak langsung bergantung pada draf, perintah akan menampilkan galat sebelum membersihkan direktori output dan mencantumkan rantai dependensinya.

Kompilasi komponen yang dapat dirilis menjadi direktori ESM independen yang dapat dibaca dan mempertahankan dependensi eksternal yang diperlukan (`<Comp>/_.js`, `<Comp>/_.css`, `<Comp>/i18n/<lang>.js`, runtime bersama `_/`, serta `manifest.json`).

- `--ui-dir`: Direktori root pustaka komponen, default `ui`
- `--from`: Bahasa sumber, secara default mengikuti `from` situs, jika belum dikonfigurasi gunakan `zh`
- `--out`: Direktori output, default `dist/dl`
- `--tran`: Jalankan terjemahan inkremental `tran` sebelum pembangunan, default `false`

### `pub`

Baca paket unduhan berdasarkan nama file dan ringkasan di `dl/manifest.json`, lalu abaikan file di luar daftar. Jika ada file yang hilang, jalur tidak valid, atau ringkasannya tidak cocok, proses akan dihentikan. Hasilkan paket rilis dua lapis yang berisi direktori root dengan `<Comp>.js` terkompresi (CSS disematkan, `svg/<hash>.js` diduplikasi dan dipisahkan, serta `i18n/<Comp>/<lang>.js` dalam direktori satu komponen) dan subdirektori `dl/`.

- `--dl`: Direktori hasil pembangunan langkah pertama, default `dist/dl`
- `--out`: Direktori output paket rilis, default `dist/pub`
- `--name`: Nama paket `package.json` yang dihasilkan, default `@webc.site/ui`
- `--ver`: Tentukan nomor versi paket; jika dihilangkan, baca `package.json` dari direktori kerja saat ini atau gunakan `0.1.0` sebagai cadangan

### `add [comp..]`

Secara otomatis melakukan clone atau pull fast-forward repositori `webc` di direktori induk proyek host (default `../webc`), memindai kode sumber proyek, gaya yang dikonfigurasi, dan tampilan bawaan yang diaktifkan, lalu membuat symlink relatif untuk komponen yang dibutuhkan beserta dependensi transitifnya ke direktori `ext` pada `site.nt`. Bersihkan symlink menggunakan kumpulan entri yang sama. Lewati pull jika ada perubahan yang belum di-commit di workspace. Kegagalan pull akan menghasilkan error; gunakan `--no-pull` untuk secara eksplisit memilih salinan lokal.

- `[comp..]`: parameter posisional opsional; jika diabaikan, referensi proyek akan dipindai secara otomatis; jika ditentukan, soft link dibuat berdasarkan komponen yang diberikan beserta dependensi transitifnya
- `--ext, --out`: Direktori target, menimpa `ext` situs, jika belum dikonfigurasi gunakan `ext/webc`
- `--from`: menentukan direktori `ui` lokal secara langsung, melewati `git clone` dan `git pull`
- `--repo`: alamat repositori Git yang digunakan saat kloning `webc`, default `https://atomgit.com/anydb/webc.git`
- `--site-dir`: direktori konfigurasi dan entry situs untuk memindai view bawaan yang diaktifkan, default `site`
- `--pull` / `--no-pull`: apakah `git pull` dijalankan saat repositori `webc` sudah ada di direktori parent, default `true`
- `--list`: menampilkan daftar komponen yang telah di-soft link beserta statusnya
- `--check`: memvalidasi apakah ada soft link yang terputus, salah, atau konflik; keluar dengan status non-nol jika ada anomaly
- `--prune`: membersihkan soft link yang tidak lagi dirujuk oleh sumber kode proyek atau dependensi transitif

Komponen yang menggunakan multibahasa bergantung pada impor relatif ke `$i18n/_.js`. `webc dl` akan mengompilasi entry komponen, modul JS pendukung yang dirujuk entry, dan makro `$i18n` di `default.js`. `webc add` secara otomatis membuat soft link untuk modul tersebut beserta dependensi transitifnya; untuk soft link tunggal gunakan `webc add '$i18n'`, setelah dipublikasikan ke CDN menjadi `$i18n.js`.

### `site [mode]`

Gunakan `webc site app`, `webc site page`, atau `webc site s3` untuk memilih mode pembangunan. Jika diabaikan, mode `page` yang akan dibangun. Di dalam repositori, `bun site` dapat menggantikan `webc site`.

```text
dist/site/
  app/
    index.html
    app.js
  page/
    index.html
    zh/doc/dev.html
    zh/doc/dev.md
    llms.txt
    zh/llms.txt
    sitemap.xml
    zh/sitemap.xml.gz
    a/<hash>.js
    a/<hash>.css
    a/<hash>.json
    c/Copy.js
```

- `app` cocok untuk WebView seluler. Titik masuk menggunakan rute dalam format `#/zh/doc/dev`. Data halaman, demo, entri, dan dependensi kode semuanya dikemas ke dalam satu file JS. Gaya tertanam dalam paket dan menggunakan font sistem. API bisnis tetap disediakan oleh aplikasi.
- `page` menerapkan seluruh `page/` ke direktori root situs. Server harus memetakan `/zh/doc/dev` ke `/zh/doc/dev.html`. Tautan internal situs memuat JSON sesuai kebutuhan. File 404, RSS, peta situs, dan ikon tetap dipertahankan. Paket komponen di `/c/` hanya dibuat jika tampilan komponen diaktifkan dan terdapat komponen yang dapat dirilis.
- `s3` hanya dibangun di memori. Domain sumber daya menyediakan sumber daya berhash dan isi `<hash>.md`, sedangkan situs utama menyediakan halaman, indeks, dan sitemap. Domain sumber daya harus mengizinkan situs utama membaca secara lintas domain. Beranda menggunakan `index.html`, sedangkan halaman lain langsung menggunakan kunci objek seperti `zh` atau `zh/doc/dev`. Tautan lama `/zh/` dialihkan dengan 301 ke `/zh`, dengan mempertahankan parameter kueri.

Kedua mode daring menerbitkan [llms.txt](https://llmstxt.org/) dan `sitemap.xml` di direktori akar situs. Model memilih bahasa dari `/llms.txt`, lalu mencari konten Markdown yang bersesuaian dari `/zh/llms.txt`. Mesin pencari cukup mengirimkan `/sitemap.xml`, yang akan mencantumkan shard gzip untuk setiap bahasa. Alamat konten `page` berbentuk `/zh/doc/dev.md`, sedangkan alamat konten `s3` disusun dari `s3.prefix` dan nama file. Pastikan konten dapat dibaca secara publik.

Tulis pengaturan penerbitan ke `site/site.nt`, di mana `url` digunakan untuk menghasilkan URL standar dan tautan absolut dalam indeks.

```nt
url: https://webc.site
out: dist/site
from: zh

lang:
  default: en
  order:
    - en
    - zh

preview:
  host: 127.0.0.1
  port: 4173

page:
  prefix: /a/

s3:
  prefix: https://assets.example.org/
  extensionless: true
```

- `out` menentukan direktori akar output untuk `page` dan `app`. `from` menentukan bahasa sumber yang digunakan saat memindai halaman dan menerjemahkan.
- `lang.default` adalah bahasa yang digunakan saat bahasa pengunjung tidak cocok, default `en`, harus berupa bahasa yang didukung situs; `lang.order` menentukan urutan prioritas menu bahasa.
- Jika terjemahan halaman yang telah diterbitkan hilang, kosong, atau ditandai sebagai draf, proses build akan mencantumkan semua item yang hilang sekaligus dan mempertahankan direktori penerbitan sebelumnya.
- `page.prefix` menentukan jalur sumber daya, dengan default `/a/`. Jika diubah menjadi `/static/`, sumber daya juga akan ditulis ke `page/static/`.
- Isi `s3.prefix` dengan domain sumber daya terpisah beserta jalurnya. Ganti domain contoh sebelum publikasi. Atur `s3.extensionless` ke `false` untuk mempertahankan ekstensi asli file.
- `page` dapat mengatur `cdn_out` untuk menentukan direktori output sumber daya terpisah. Direktori output diresolusi relatif terhadap direktori kerja. Gunakan direktori khusus, karena seluruh isinya akan diganti setelah build berhasil.
- Mengatur `tran: true` di tingkat atas memungkinkan menjalankan penerjemahan inkremental sebelum pembangunan lokal. Mode S3 hanya membaca terjemahan yang sudah ada.

`publish.js` dan `site.nt` berada di direktori yang sama, dimuat saat build. Contoh di bawah membuat Page membundel dependensi, dan S3 memuat versi `lang` tertentu dari jsDelivr. Jika Page juga menggunakan pemetaan yang sama, tambahkan `page: { importmap }` ke objek ekspor.

```js
const importmap = {
  '@i18n.site/lang/': 'https://cdn.jsdelivr.net/npm/@i18n.site/lang@0.3.0/'
}

export default {
  s3: { importmap }
}
```

- Kunci dalam `importmap` dapat mencocokkan modul secara persis, atau menggunakan awalan paket yang diakhiri `/` untuk mencocokkan sub-paths. Nilai dari pemetaan awalan juga harus diakhiri `/`. Jika pemetaan tidak ditentukan, dependensi lokal yang akan dikemas. App selalu mengemas dependensi.
- Konfigurasikan `s3.publish(assets, pages)` di `publish.js`. Builder mengumpulkan manifest lengkap di memori, menunggu callback penerbitan selesai. Kedua grup objek menggunakan path sebagai kunci dan `[Buffer, MIME type]` sebagai nilai. Jika callback tidak dikonfigurasi, hanya dilakukan build.
- S3 menghasilkan dan mengompres HTML berdasarkan bahasa. Halaman memuat stylesheet, import map, dan skrip bisnis melalui `/B.js` yang tetap. Tautan multibahasa ditulis ke sitemap.
- Saat peluncuran, atur `Content-Type` sesuai jenis objek。Unggah aset berhash terlebih dahulu。Saat integrasi pertama, tulis `B.js` terlebih dahulu, lalu tulis halaman reguler dan halaman utama。Untuk peluncuran berikutnya, ganti `B.js` setelah halaman utama。Setel `Cache-Control: no-store` untuk `/B.js`, dan pastikan CDN serta service worker melewati cache。
- `webc site s3 --preview` menyajikan halaman dan resource statis langsung dari memori, melewati callback penerbitan. Selain root path, alamat dengan slash akhir di-redirect 301 ke alamat tanpa slash akhir, dengan parameter query tetap dipertahankan.
- Nama sumber daya berasal dari hash konten akhir. Builder pertama-tama memproses file yang dirujuk, kemudian menulis ulang referensi dan menghitung hash file tingkat atas. Jika chunk membentuk siklus, proses pembangunan akan gagal dan menampilkan rantai referensi.

```sh
webc site app
webc site page --preview
webc site s3
```

- `--conf` atau `-c` menentukan file konfigurasi situs; secara default, `site/site.nt` yang akan dibaca.
- `--preview` memulai layanan pratinjau setelah proses pembangunan. Alamat yang dipantau ditentukan oleh `preview.host` dan `preview.port`.

### `i18n`

Build resmi menyaring komponen lokal dan eksternal sesuai deskripsi bahasa sumber; saat memindai direktori akar proyek, draf juga dikecualikan. Menentukan direktori draf secara eksplisit akan menghasilkan error. Kamus dev dapat mencakup draf, tetapi tidak dapat diunggah. Perintah menampilkan pemetaan bahasa ke nama file.

- `--dir`: Larik direktori yang akan dipindai, default `['ui']`
- `--from`: Bahasa sumber, secara default mengikuti `from` situs, jika belum dikonfigurasi gunakan `zh`
- `--mode`: Mode kompilasi, mendukung `prod`, `comp`, dan `dev`, default `prod`
- `--suffix`: Akhiran nama file paket produksi; jika diatur ke string kosong, output akan menggunakan nama hash murni, default `.js`
- `--out`: direktori output lokal; default mode pengembangan adalah `.cache/i18n`, sedangkan mode lainnya adalah `dist/i18n`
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

Saat menjalankan `webc i18n --s3`, paket bahasa diunggah berdasarkan hash konten melalui [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up). Gunakan `--suffix` untuk menentukan apakah akan menulis ke objek dengan ekstensi atau tanpa ekstensi.
