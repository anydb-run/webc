# @webc.site/i18n

Pengurus keadaan masa pelaksanaan multibahasa ringan merentasi Web dan [Lynx](https://lynxjs.org/) serta pemuat tuntut-bebutir.

Melalui `globalThis[Symbol.for('webc:i18n')]`, bas keadaan masa nyata dikongsi untuk memastikan pelbagai komponen import dalam talian atau instans pemuatan hibrid disegerakkan secara masa nyata semasa penukaran bahasa pada tab semasa, dan boleh disegerakkan ke tab lain yang berkongsi punca melalui `BroadcastChannel`.

## Penggunaan

Demonstrasi daripada [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/i18n/examples/basic.js):

```js
import {
  LANG,
  i18nReg,
  i18nReset,
  langConf,
  langSet,
  onLang
} from '@webc.site/i18n'

const PACKS = {
    zh: [['Selamat menggunakan', ['Hai,', 0]]],
    en: [['Welcome', ['Hello, ', 0]]]
  },
  tick = () => new Promise((done) => setTimeout(done, 0))

// Konfigurasi bahasa disokong, bahasa awal, dan pemuat pakej bahasa asynchronous
langConf({
  lang_li: ['zh', 'en'],
  lang: 'zh',
  prod_load: async (code) => PACKS[code]
})

const unWatch = onLang((code) => console.log('lang:', code)),
  unComp = i18nReg(0, ([title, greet]) => {
    console.log(LANG, '->', title, '|', greet('WebC'))
  })

await tick()
// Selepas menukar bahasa, secara automatik ambil pakej bahasa sasaran dan jalankan semula callback komponen yang aktif
langSet('en')
await tick()

unComp()
unWatch()
i18nReset()
```

## Antaramuka

### Pembolehubah Keadaan

- `LANG`: Eksport sahaja-baca kod bahasa semasa yang berkuat kuasa
- `LANG_LI`: Eksport sahaja-baca senarai semua bahasa yang tersedia dalam konfigurasi

### langConf

`langConf(opts)` Inisialisasi atau kemas kini konfigurasi masa pelaksanaan, menerima objek konfigurasi bernama:

- `lang_li`: Larik kod bahasa yang tersedia
- `lang`: Bahasa awal yang ditetapkan secara paksa; jika dikecualikan, baca secara berturutan dari `localStorage.L`, `lang_li[0]`, atau gantungan `'zh'`
- `from_lang`: Kod bahasa punca gantungan
- `lang_map`: Objek pemetaan dari kod bahasa ke alamat pakej bahasa pengeluaran
- `base`: Prefiks laluan relatif pakej pengeluaran, lalai `'/'`
- `dev_base`: Prefiks laluan ambil mengikut komponen dalam mod pembangunan, lalai `'/_i18n/'`
- `prod_load` / `dev_load`: Pemuat asynchronous tersuai, sesuai untuk jambatan rentas benang atau ujian memori

### langSet

`langSet(code)` Tukar bahasa semasa, kemas kini storan setempat dan segerakkan ke tab lain yang berkongsi punca melalui `BroadcastChannel('webc:lang')`, kemudian maklumkan semua pelanggan.

### onLang

`onLang(fn)` Daftar callback perubahan bahasa global; jika `LANG` telah diinisialisasi, akan dilaksanakan sekali secara serta-merta, dan mengembalikan fungsi pelepasan ikatan.

### $i18n

Fungsi penanda tempat untuk masa kompilasi. Jika dipanggil secara langsung pada masa pelaksanaan tanpa dipinda oleh [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile), akan melontarkan pengecualian.

### Antaramuka Masa Pelaksanaan Hasil Kompilasi

Fungsi-fungsi berikut dijana dan dipanggil secara automatik oleh plugin kompilasi atau pakej komponen bebas:

- `i18nComp(meta_url, from_lang, lang_li, base_rel, apply)`: Ikatan pemuat tuntut-bebutir berisi-sendiri untuk eksport bebas dan komponen URL dalam talian; jika `langConf` tidak dipanggil secara eksplisit, padankan bahasa awal secara berturutan dari `localStorage.L`, `navigator.language`, dan `from_lang`, muat dan simpan pakej bahasa mengikut `new URL(base_rel + lang + '.js', meta_url)`
- `i18nReg(comp_id, apply)`: Ikatan ID komponen dalam mod pakej penuh pengeluaran, selepas mengambil pakej penuh, panggil `apply` dengan `bundle_li[comp_id]`, dengan nombor urut permintaan untuk mengelakkan timbal-balik rentetan sejajar
- `i18nDev(comp_key, apply)`: Dalam mod pembangunan, ambil terma komponen tunggal mengikut `comp_key` dan daftarkan hook segarkan nombor versi
- `i18nDevDrop(comp_key)`: Dalam mod pembangunan, tambah nombor versi komponen, kosongkan kesh komponen ini dan ambil semula terma semasa secara serta-merta
- `devUrl(comp_key, code)`: Kira URL permintaan pakej pembangunan dengan parameter pemusnah kesh `?v=`
- `i18nApply(code, bundle_li)`: Selepas benang utama Lynx menerima data dari latar belakang, suntik ke kesh pengeluaran dan terapkan bahasa
- `i18nReset()`: Tetapkan semula kesh masa pelaksanaan, tutup `BroadcastChannel` dan kosongkan status pelanggan dan konfigurasi, untuk kegunaan pengasingan ujian unit

### tplBind

Import dari `@webc.site/i18n/tpl.js`:

- `tplBind(entry_li)`: Ikatan larik serpihan ringkas Lynx (integer biasa menunjukkan indeks penyisipan parameter mentah, larik elemen tunggal `[idx]` menunjukkan penyisipan pelarian HTML) sebagai string boleh panggil atau fungsi closure.
