# Muat kamus sesuai kebutuhan, perbarui komponen di tempat saat beralih bahasa

Komponen berlangganan teks melalui `$i18n`. Beberapa komponen berbagi bahasa saat ini, dan tab dengan sumber yang sama disinkronkan melalui `BroadcastChannel`. Jika memerlukan tombol pemilihan bahasa, gunakan bersama [I18n](../../../I18n/i18n/zh/README.md).

## Beralih bahasa

Situs WebC dan pratinjau mandiri akan diinisialisasi secara otomatis. Saat merakit aplikasi sendiri, atur daftar bahasa dan bahasa sumber sebelum memasang komponen. Jika parameter ketiga dihilangkan, `init` akan secara otomatis mendeteksi bahasa awal.

```js
const lang_li = ['zh', 'en']
const unLang = init(lang_li, 'zh')
const un = onLang((lang) => {
  document.documentElement.lang = lang
})
setLang('en')
```

- Saat aplikasi ditutup, panggil `un()` terlebih dahulu untuk membatalkan langganan sendiri, lalu panggil `unLang()` untuk menutup saluran lintas tab, membersihkan cache, dan menghentikan pengikatan kamus. Setelah inisialisasi ulang, fungsi pembersihan lama tidak akan menutup instans baru.
- `init(lang_li, source, initial?)`: Mengatur daftar bahasa yang tersedia dan bahasa sumber. Jika `initial` dihilangkan, akan dideteksi secara otomatis, dan mengembalikan fungsi pembersihan. Pemanggilan tanpa parameter akan menghentikan pendengaran, menutup saluran, dan mengosongkan cache.
- `LANG` dan `LANG_LI` masing-masing adalah bahasa saat ini dan daftar bahasa yang tersedia.
- `langDetect(lang_li, source, candidate?)` secara berurutan mencocokkan bahasa yang ditentukan, penyimpanan lokal, preferensi browser, dan terakhir kembali ke bahasa sumber atau item pertama dalam daftar.
- `onLang(fn)` segera dipanggil sekali jika bahasa sudah tersedia. Saat melepas langganan, panggil `un()` yang dikembalikan.
- `setLang(code)` memperbarui bahasa saat ini dan memberitahu para pelanggan. Pengaturan ulang ke bahasa yang sama tidak akan menyegarkan.

## Teks komponen

```js
const un = $i18n((copy, failed) => {
  $txt(tip, has_error ? failed : copy)
})
```

`$i18n` perlu diproses oleh kompiler WebC. Parameter callback sesuai dengan kunci `_.nt` dari bahasa sumber komponen. Saat melepas langganan, panggil `un()`. Selama runtime, permintaan lama yang dikembalikan sebelum beralih bahasa atau setelah pelepasan langganan akan diabaikan. Jika permintaan saat ini gagal, teks yang sudah ditampilkan akan dipertahankan, kesalahan akan dicetak ke konsol, dan cache yang gagal akan dihapus. Saat memuat bahasa tersebut lagi, permintaan dapat dilakukan kembali. Komponen yang diinstal langsung atau diimpor dari CDN sudah selesai dikompilasi.

## Cara pemuatan

- Untuk seluruh situs, gunakan `setPacks(prefix, hash_li)`, di mana urutan `hash_li` sesuai dengan daftar bahasa. `setProdLoad(load)` mendaftarkan pemuat kustom, di mana `load(code)` mengembalikan Promise yang diurai menjadi array dua dimensi berdasarkan nomor komponen, dengan entri setiap komponen disusun sesuai urutan kompilasi. Pendaftaran ulang akan mengosongkan cache paket bahasa seluruh situs.
- `langWait(code)` memuat terlebih dahulu paket bahasa seluruh situs. Ia membaca cache sesuai hasil pencocokan bahasa, dan melempar kesalahan jika pemuatan gagal. Dalam mode pengembangan, impor `devWait(comp_key, code)` dari `$i18n/dev.js` untuk memuat kamus satu komponen terlebih dahulu.
- `i18nReg(comp_id, apply)` berlangganan kamus seluruh situs, `i18nComp(meta_url, source, lang_li, base_rel, apply)` berlangganan kamus komponen mandiri, dan `i18nDemo(source, lang_li, prefix, hash_li, apply)` berlangganan kamus demo online. Ketiganya mengembalikan fungsi pembersihan, dan `apply` menerima array atau objek entri yang sesuai dengan komponen.
- `@webc.site/ui/$i18n/dev.js` juga mengekspor `i18nDev(key, apply)`, `i18nDevDrop(key)`, `devWait(key, code)`, dan `devWatch(path, refresh = i18nDevDrop)`. `devWatch` mengembalikan fungsi penghenti yang secara otomatis menutup aliran peristiwa saat halaman disembunyikan. Kode sumber komponen secara seragam menggunakan `$i18n`, dan kompiler pengembangan secara otomatis memilih entri pengembangan. Versi unduhan dan CDN tidak menyertakan logika pembaruan panas.
