# Muat kamus mengikut keperluan; kemas kini komponen di tempat semasa menukar bahasa

Komponen melanggan teks melalui `$i18n`. Beberapa komponen berkongsi bahasa semasa, dan tab daripada sumber yang sama disegerakkan melalui `BroadcastChannel`. Apabila butang pemilihan bahasa diperlukan, gunakan bersama [I18n](../../../I18n/i18n/zh/README.md).

## Tukar bahasa

Laman WebC dan pratonton bebas akan dimulakan secara automatik. Apabila memasang aplikasi sendiri, tetapkan senarai bahasa dan bahasa sumber sebelum memasang komponen. Jika parameter ketiga ditinggalkan, `init` akan mengesan bahasa awal secara automatik.

```js
const lang_li = ['zh', 'en']
const unLang = init(lang_li, 'zh')
const un = onLang((lang) => {
  document.documentElement.lang = lang
})
setLang('en')
```

- Apabila aplikasi dihentikan, panggil `un()` dahulu untuk membatalkan langganan sendiri, kemudian panggil `unLang()` untuk menutup saluran antara tab, membersihkan cache, dan menghentikan pengikatan kamus. Selepas penginitian berulang, fungsi pembersihan lama tidak akan menutup instans baharu.
- `init(lang_li, source, initial?)`: tetapkan senarai bahasa yang tersedia dan bahasa sumber; jika `initial` ditinggalkan, ia dikesan secara automatik; mengembalikan fungsi pembersihan. Panggilan tanpa parameter akan menghentikan pendengaran, menutup saluran, dan mengosongkan cache.
- `LANG` dan `LANG_LI` masing-masing ialah bahasa semasa dan senarai bahasa yang tersedia.
- `langDetect(lang_li, source, candidate?)` memadankan bahasa yang ditentukan, storan tempatan, dan keutamaan pelayar secara berurutan, kemudian beralih kepada bahasa sumber atau item pertama dalam senarai.
- `onLang(fn)` dipanggil serta-merta sekali jika bahasa sedia ada. Apabila dinyahpasang, panggil `un()` yang dikembalikan.
- `setLang(code)` mengemas kini bahasa semasa dan memaklumkan para pelanggan. Menetapkan bahasa yang sama berulang kali tidak akan menyegarkan.

## Teks komponen

```js
const un = $i18n((copy, failed) => {
  $txt(tip, has_error ? failed : copy)
})
```

`$i18n` perlu diproses oleh pengkompil WebC. Parameter panggil balik sepadan dengan kunci `_.nt` bahasa sumber komponen. Apabila dinyahpasang, panggil `un()`. Pada masa laluan, permintaan lama yang dikembalikan sebelum menukar bahasa atau selepas dinyahpasang diabaikan. Jika permintaan semasa gagal, kekalkan teks yang telah dipaparkan, output ralat ke konsol, dan kosongkan cache yang gagal. Permintaan boleh dibuat semula apabila memuat bahasa tersebut pada kali seterusnya. Komponen yang dipasang terus atau diimport dari CDN telah pun selesai dikompil.

## Kaedah muat

- Untuk keseluruhan laman, gunakan `setPacks(prefix, hash_li)`, dengan `hash_li` disusun mengikut senarai bahasa. `setProdLoad(load)` mendaftar pemuat tersuai; `load(code)` mengembalikan Promise yang diselesaikan kepada tatasusunan dua dimensi mengikut nombor komponen, dengan entri setiap komponen disusun mengikut urutan kompilasi. Pendaftaran semula akan mengosongkan cache pakej bahasa untuk keseluruhan laman.
- `langWait(code)` memuat awal pakej bahasa untuk keseluruhan laman. Ia membaca cache mengikut hasil padanan bahasa, dan melontarkan ralat jika pemuatan gagal. Dalam mod pembangunan, import `devWait(comp_key, code)` dari `$i18n/dev.js` untuk memuat awal kamus bagi satu komponen.
- `i18nReg(comp_id, apply)` melanggan kamus keseluruhan laman, `i18nComp(meta_url, source, lang_li, base_rel, apply)` melanggan kamus komponen bebas, dan `i18nDemo(source, lang_li, prefix, hash_li, apply)` melanggan kamus demo dalam talian. Ketiga-tiganya mengembalikan fungsi pembersihan, dan `apply` menerima tatasusunan atau objek entri yang sepadan dengan komponen.
- `@webc.site/ui/$i18n/dev.js` juga mengeksport `i18nDev(key, apply)`, `i18nDevDrop(key)`, `devWait(key, code)` dan `devWatch(path, refresh = i18nDevDrop)`. `devWatch` mengembalikan fungsi berhenti yang secara automatik menutup aliran peristiwa apabila halaman disembunyikan. Kod sumber komponen semuanya menggunakan `$i18n`; pengkompil pembangunan secara automatik memilih titik masuk pembangunan. Versi muat turun dan versi CDN tidak mengandungi logik kemas kini panas.
