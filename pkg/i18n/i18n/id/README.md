# @webc.site/i18n

Manajemen status runtime multibahasa ringan dan pemuat on-demand lintas Web dan [Lynx](https://lynxjs.org/).

Berbagi bus status real-time melalui `globalThis[Symbol.for('webc:i18n')]` untuk memastikan beberapa komponen yang diimpor secara online atau instans pemuatan campuran dapat menyinkronkan perubahan bahasa secara real-time di tab saat ini, serta dapat disinkronkan ke tab lain dengan sumber yang sama melalui `BroadcastChannel`.

## Penggunaan

Demonstrasi berasal dari [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/i18n/examples/basic.js):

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
    zh: [['Selamat datang', ['Halo, ', 0]]],
    en: [['Welcome', ['Hello, ', 0]]]
  },
  tick = () => new Promise((done) => setTimeout(done, 0))

// Konfigurasikan bahasa yang didukung, bahasa awal, dan pemuat paket bahasa asinkron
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
// Setelah bahasa diubah, paket bahasa target akan otomatis diambil dan callback komponen yang aktif akan dijalankan ulang
langSet('en')
await tick()

unComp()
unWatch()
i18nReset()
```

## Antarmuka

### Variabel status

- `LANG`: diekspor sebagai baca-saja untuk kode bahasa yang sedang aktif
- `LANG_LI`: diekspor sebagai baca-saja untuk daftar semua bahasa yang tersedia dalam konfigurasi

### langConf

`langConf(opts)` menginisialisasi atau memperbarui konfigurasi runtime, menerima objek konfigurasi bernama:

- `lang_li`: array kode bahasa yang tersedia
- `lang`: bahasa awal yang ditentukan secara paksa; jika tidak disertakan, secara berurutan membaca `localStorage.L`, `lang_li[0]`, atau kembali ke `'zh'`
- `from_lang`: kode bahasa sumber untuk fallback
- `lang_map`: objek pemetaan dari kode bahasa ke alamat paket bahasa produksi
- `base`: awalan jalur relatif untuk paket produksi, default `'/'`
- `dev_base`: awalan jalur untuk pengambilan berdasarkan komponen dalam mode pengembangan, default `'/_i18n/'`
- `prod_load` / `dev_load`: pemuat asinkron kustom, cocok untuk jembatan lintas-thread atau pengujian memori

### langSet

`langSet(code)` mengubah bahasa saat ini, memperbarui penyimpanan lokal, dan menyinkronkan ke tab lain dengan sumber yang sama melalui `BroadcastChannel('webc:lang')`, lalu memberitahu semua subscriber.

### onLang

`onLang(fn)` mendaftarkan callback perubahan bahasa global; jika `LANG` sudah diinisialisasi, callback akan langsung dieksekusi sekali, dan mengembalikan fungsi untuk membatalkan pendaftaran.

### $i18n

Fungsi penanda placeholder saat kompilasi. Jika dipanggil langsung saat runtime tanpa diubah oleh [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile), akan memicu pengecualian.

### Antarmuka runtime untuk hasil kompilasi

Fungsi-fungsi berikut dihasilkan secara otomatis oleh plugin kompilasi atau pengemas komponen mandiri:

- `i18nComp(meta_url, from_lang, lang_li, base_rel, apply)`: binding pemuatan on-demand mandiri untuk komponen yang diekspor secara terpisah dan komponen URL online; jika `langConf` tidak dipanggil secara eksplisit, bahasa awal akan dicocokkan secara berurutan dari `localStorage.L`, `navigator.language`, dan `from_lang`, lalu paket bahasa akan dimuat dan disimpan dalam cache menggunakan `new URL(base_rel + lang + '.js', meta_url)`
- `i18nReg(comp_id, apply)`: binding ID komponen untuk mode paket lengkap produksi; setelah paket lengkap diambil, `apply` dipanggil dengan `bundle_li[comp_id]`, disertai nomor urut permintaan untuk mencegah penimpaan yang tidak berurutan akibat konkurensi
- `i18nDev(comp_key, apply)`: dalam mode pengembangan, mengambil entri komponen tunggal berdasarkan `comp_key`, dan mendaftarkan hook pembaruan nomor versi
- `i18nDevDrop(comp_key)`: dalam mode pengembangan, menambah nomor versi komponen, membersihkan cache komponen tersebut, dan segera mengambil ulang entri saat ini
- `devUrl(comp_key, code)`: menghitung URL permintaan paket pengembangan dengan parameter penghapus cache `?v=`
- `i18nApply(code, bundle_li)`: setelah data diterima oleh thread utama Lynx dari latar belakang, data tersebut disuntikkan ke dalam cache produksi dan bahasanya diterapkan
- `i18nReset()`: mereset cache runtime, menutup `BroadcastChannel`, serta mengosongkan status subscriber dan konfigurasi, digunakan untuk isolasi pengujian unit

### tplBind

Impor dari `@webc.site/i18n/tpl.js`:

- `tplBind(entry_li)`: mengikat array fragmen kompak Lynx (bilangan bulat biasa menunjukkan indeks interpolasi parameter mentah, array satu elemen `[idx]` menunjukkan interpolasi yang di-escape HTML) menjadi string atau fungsi closure yang dapat dipanggil.
