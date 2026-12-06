# @webc.site/cli

Alat baris perintah `webc`, bertanggungjawab untuk penjanaan rangka kerja komponen, penyahpepijatan kemas kini panas, pembinaan komponen Web bebas dalam dua langkah, pemasangan dan muat turun komponen tanpa npm, kompilasi terjemahan berbilang bahasa, serta pembungkusan pengeluaran untuk Web dan Lynx.

Setiap subperintah turut dieksport sebagai modul mengikut laluan, dan boleh dipanggil secara pengaturcaraan dalam skrip Node atau Bun.

## Pemasangan

Pasang alat baris perintah global (perlu pasang [Bun](https://bun.sh/) terlebih dahulu):

```sh
bun i -g @webc.site/cli
```

## Penggunaan

Cipta dan pratonton satu komponen atau tapak paparan penuh:

```sh
# Jana komponen, gaya, entri dan templat pratonton di bawah ui/Alert
webc new Alert

# Mulakan pelayan pembangunan tapak paparan seluruh pustaka
webc dev

# Mulakan pelayan penyahpepijatan komponen tunggal, berserta perkhidmatan bundle Lynx dan bekas desktop
webc dev Copy --lynx --desktop
```

Bina komponen bebas tanpa kebergantungan npm dalam dua langkah, kemudian muat turun ke direktori sasaran:

```sh
# Langkah pertama: Kompil ui/ kepada komponen boleh muat turun yang boleh dibaca, menggunakan laluan relatif dan tanpa kebergantungan npm (dist/dl)
webc dl

# Langkah kedua: Jana daripada dist/dl produk termampat yang boleh diimport melalui URL dalam talian untuk penerbitan CDN/npm (dist/pub)
webc pub

# Muat turun Copy dan komponen kebergantungannya daripada CDN npm lalai ke src/ui (tanpa mengubah package.json)
webc add Copy

# Muat turun hanya bahasa yang diperlukan, serta sesuaikan sumber atau direktori output
webc add I18n --lang zh,en -o public/ui --from https://example.com/c/Copy.js
```

Terjemah dan bina keseluruhan tapak atau aplikasi dwihala:

```sh
# Sahkan sintaks .nt dan laksanakan terjemahan tambahan melalui @i18n.site/sdk
webc tran

# Kompil hanya pek bahasa dwihala ke dist/i18n
webc i18n --target all

# Kompil pek bahasa dan bina produk pengeluaran Web dan Lynx
webc build --target all

# Bina tapak paparan bebas (eksport pakej komponen dalam talian /c/ secara serentak), dan boleh mulakan perkhidmatan pratonton tempatan pada masa yang sama
webc site --preview
```

## Parameter baris perintah

### `new <name>`

Jana rangka kerja komponen berorientasikan fungsi tulen dalam direktori komponen yang ditentukan.

- `<name>`: Parameter kedudukan wajib, nama komponen
- `--ui-dir`: Direktori akar pustaka komponen, lalai `ui`
- `--from`: Kod bahasa sumber, lalai `zh`

### `dev [comp]`

Mulakan pelayan pembangunan untuk komponen tunggal atau keseluruhan tapak paparan.

- `[comp]`: Nama komponen pilihan; jika ditinggalkan, mulakan perkhidmatan paparan keseluruhan tapak
- `--ui-dir`: Direktori akar pustaka komponen, lalai `ui`
- `--from`: Kod bahasa sumber, lalai `zh`
- `--port`: Port penyahpepijatan Web, lalai `3000` (perkhidmatan Lynx menggunakan `port + 1`)
- `--host`: Alamat hos yang didengar, lalai `127.0.0.1`
- `--lynx`: Mulakan pelayan pembangunan kompilasi Lynx dan saluran penyegaran automatik `/_webc_reload` secara serentak, lalai `false`
- `--desktop`: Aktifkan penyahpepijatan Lynx dan mulakan hos penyahpepijatan desktop `desktop/lynxtron`, lalai `false`

### `dl`

Binaan langkah pertama: Kompil direktori komponen kepada direktori ESM bebas yang boleh dibaca dan tanpa kebergantungan npm (`<Comp>/_.js`, `<Comp>/_.css`, `<Comp>/i18n/<lang>.js`, masa jalanan kongsi `_/` dan `manifest.json`).

- `--ui-dir`: Direktori akar pustaka komponen, lalai `ui`
- `--from`: Kod bahasa sumber, lalai `zh`
- `--out`: Direktori output, lalai `dist/dl`
- `--tran`: Laksanakan terjemahan tambahan `tran` sebelum binaan, lalai `false`

### `pub`

Binaan langkah kedua: Hanya baca direktori output `dl` untuk menjana pakej penerbitan dua lapisan yang mengandungi `<Comp>.js` termampat di direktori akar (CSS dalam talian, `svg/<hash>.js` yang dipisahkan dan dinyahduplikasi, `i18n/<Comp>/<lang>.js` bagi setiap komponen) serta subdirektori `dl/`.

- `--dl`: Direktori hasil binaan langkah pertama, lalai `dist/dl`
- `--out`: Direktori output pakej penerbitan, lalai `dist/pub`
- `--name`: Nama pakej dalam `package.json` yang dijana, lalai `@webc.site/ui`
- `--ver`: Tentukan nombor versi pakej; jika ditinggalkan, baca `package.json` direktori kerja semasa atau kembali kepada `0.1.0`

### `add <comp..>`

Muat turun komponen tanpa npm dan kebergantungan transitif daripada hasil `dl` langkah pertama ke direktori sasaran, tanpa mengubah `package.json` hos, serta kekalkan `cache.csv` dalam direktori output untuk melindungi fail yang diubah suai secara manual di tempatan (jika pengubahsuaian tempatan dikesan, ia akan dilangkau secara lalai dan tidak ditindih).

- `<comp..>`: Parameter kedudukan wajib, menyokong nama komponen (`Copy`), nama pakej terhad (`@scope/pkg@ver/Comp`) atau URL dalam talian
- `--from`: Sumber komponen, menyokong nama pakej npm, direktori tempatan atau alamat HTTP jauh, lalai `@webc.site/ui`
- `-o, --out`: Direktori sasaran untuk penulisan, lalai `src/ui`
- `--lang`: Tentukan senarai kod bahasa yang dimuat turun (bahasa sumber akan sentiasa dikekalkan; jika ditinggalkan, semua bahasa yang tersedia akan dimuat turun)
- `--force`: Paksa tindih jika terdapat fail yang diubah suai secara manual di tempatan, lalai `false`

### `site`

Bina tapak paparan komponen statik yang boleh diterbitkan, dengan mengeluarkan senarai komponen dalam format JSON dan dokumen Markdown bagi setiap bahasa, serta memuatkan pakej penerbitan bebas di `/c/` (termasuk `/c/dl/`).

- `--ui-dir`: Direktori akar pustaka komponen, lalai `ui`
- `--site-dir`: Direktori kod sumber tapak paparan, lalai `site`
- `--from`: Kod bahasa sumber, lalai `zh`
- `--out`: Direktori output, lalai `dist/site`
- `--suffix`: Akhiran nama fail pek bahasa dengan hash kandungan, lalai `.js`
- `--s3`: Muat naik pek bahasa pengeluaran ke storan objek melalui [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up), lalai `false`
- `--tran`: Laksanakan terjemahan tambahan `tran` sebelum binaan, lalai `false`
- `--preview`: Mulakan perkhidmatan pratonton HTTP tempatan (termasuk fallback SPA) selepas binaan, lalai `false`
- `--port`: Port pratonton tempatan, lalai `4173`
- `--host`: Alamat hos pratonton tempatan, lalai `127.0.0.1`

### `i18n`

Imbas semua entri komponen dalam direktori, kemudian kompil dan jana pek bahasa dalam mod pembangunan mengikut modul komponen atau dalam mod pengeluaran dengan ringkasan berdasarkan hash kandungan.

- `--dir`: Tatasusunan direktori untuk diimbas, lalai `['ui']`
- `--from`: Kod bahasa sumber fallback, lalai `zh`
- `--target`: Sasaran kompilasi, menyokong `web`, `lynx` atau `all`, lalai `web`
- `--mode`: Mod kompilasi, menyokong `prod` dan `dev`, lalai `prod`
- `--suffix`: Akhiran nama fail pakej pengeluaran; tetapkan kepada rentetan kosong untuk mengeluarkan nama hash tulen, lalai `.js`
- `--out`: Direktori output tempatan, lalai `dist/i18n`
- `--s3`: Muat naik pek bahasa pengeluaran ke storan objek dan tulis pautan yang dikembalikan ke dalam `lang_map`, lalai `false`
- `--tran`: Panggil terjemahan `tran` sebelum kompilasi, lalai `false`
- `--include-demo`: Sama ada untuk menyertakan entri dalam direktori `demo`, lalai `false`

### `tran`

Gunakan [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile) terlebih dahulu untuk mengesahkan sintaks `.nt` satu lapisan dan pemboleh ubah interpolasi, kemudian panggil [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk) untuk menerjemah entri dan dokumen.

- `--dir`: Tatasusunan direktori yang perlu diterjemah; jika kosong dan `i18n.nt` wujud, laksanakan mengikut peraturan fail konfigurasi
- `-c, --conf`: Tentukan laluan fail konfigurasi tugasan
- `--from`: Kod bahasa sumber, lalai `zh`
- `-t, --to`: Tentukan tatasusunan kod bahasa sasaran, menyokong pemisahan koma atau penghantaran berulang
- `--api-conf`: Laluan fail konfigurasi antara muka model (lalai membaca `I18N_API_CONF` atau direktori konfigurasi sistem `i18n.site/api.nt`)
- `-j, --jobs`: Had selari terjemahan global
- `--theirs`: Apabila terdapat tanda konflik Git, utamakan bahagian yang digabungkan, lalai `false`
- `--purge`: Kosongkan cache terjemahan direktori sasaran dan keluar tanpa meminta antara muka terjemahan, lalai `false`
- `--check`: Laksanakan pengesahan struktur `.nt` sebelum terjemahan; boleh langkau dengan `--no-check`, lalai `true`
- `--plain`: Memaksa output kemajuan terjemahan secara baris demi baris; secara lalai, bar kemajuan akan disegarkan secara automatik dalam terminal, nilai lalai `false`
- `--quiet`: Menutup output kemajuan terjemahan masa nyata, lalai `false`
- `--retry`：Bilangan pusingan percubaan semula pelengkap automatik apabila sebahagian fail gagal, lalai `3`

### `build`

Laksanakan kompilasi pek bahasa pengeluaran, penggantian pokok sintaks abstrak `$i18n` dan pembinaan dwihala Rsbuild.

- `--entry`: Laluan fail entri; jika ditinggalkan, cari secara automatik `demo/_.js` atau `_.js` di bawah komponen pertama
- `--dir`: Tatasusunan direktori imbasan entri, lalai `['ui']`
- `--from`: Kod bahasa sumber, lalai `zh`
- `--target`: Sasaran binaan, menyokong `web`, `lynx` atau `all`, lalai `web`
- `--suffix`: Akhiran pek bahasa pengeluaran, lalai `.js`
- `--out`: Direktori akar output, lalai `dist`
- `--s3`: Muat naik pek bahasa ke storan objek dan suntik URL dalam talian ke dalam konfigurasi entri, lalai `false`
- `--tran`: Laksanakan `tran` secara automatik sebelum binaan, lalai `false`
- `--desktop`: Bina hasil Lynx secara serentak dan salin `main.lynx.bundle` ke `desktop/lynxtron`, lalai `false`

## Fail konfigurasi

### Konfigurasi tugasan terjemahan `i18n.nt`

Apabila menjalankan `webc tran` tanpa menentukan `--dir`, cari `i18n.nt` dalam direktori kerja:

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir`: Laluan direktori `i18n` yang perlu diimbas atau corak wildcard
- `from`: Kod bahasa sumber
- `to`: Senarai kod bahasa sasaran; jika ditinggalkan, terjemah ke semua bahasa yang disokong

Konfigurasi antara muka model `api.nt`, glosari istilah `i18n.term.nt` dan mekanisme cache terjemahan diuruskan secara bersepadu oleh [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

### Pemboleh ubah persekitaran untuk muat naik storan objek

Apabila `--s3` diaktifkan, muat naik pek bahasa ke storan objek berdasarkan hash kandungan melalui [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up); gunakan `--suffix` untuk menentukan sama ada objek dengan sambungan atau tanpa sambungan yang akan ditulis.
