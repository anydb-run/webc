# Kod Pengesahan Klik Aliran Cahaya

Mengikut urutan petunjuk di atas, klik tiga bentuk secara berturutan dalam nebula yang mengalir. Klik nombor yang telah ditanda akan membatalkan klik tersebut dan klik berikutnya; klik butang muat semula untuk menukar soalan.

Jalankan `webc add Captcha` untuk memasang komponen, dan sediakan soalan serta hasil pengesahan melalui panggilan balik. Apabila menggunakan backend [hix](https://crates.io/crates/hix), jalankan terus `webc add Captcha.hix`; rujuk [Penyepaduan Kod Pengesahan](https://webc.site/zh/ui/Captcha.hix).

## Penyepaduan Lalai

Setelah memulakan permintaan seluruh tapak menggunakan [api](https://webc.site/zh/ui/api), `Captcha.hix/default.js` akan mengambil soalan secara automatik, membuka [Box](https://webc.site/zh/ui/Box), dan mencuba semula permintaan asal dengan jawapan. Halaman tidak perlu lagi mencipta tetingkap timbul atau mendaftarkan fungsi penyerahan.

## Penyepaduan Berasingan

Mengambil soalan dan menyerahkan jawapan adalah operasi yang wajib; setiap pengesahan dimulakan secara berasingan.

```js
import { init } from './ui/Captcha/_.js'

const [mount, open] = init(load, submit),
  passed = await open()
```

## Nilai Pulangan Pengambilan Soalan dan Pengesahan

Kedua-dua panggilan balik boleh mengembalikan tatasusunan secara langsung atau secara asinkron. Pemalar diimport daripada `./ui/Captcha/_.js`.

- `load(signal)` mengembalikan satu soalan `[seed, round_li, width, height]`. `seed` ialah pengecam soalan yang dihantar semula seadanya semasa penyerahan; lebar dan tinggi menggunakan piksel imej asal.
- Setiap pusingan dalam `round_li` ialah `[kind, hint_li, image]`. Bagi soalan klik, `kind` ialah `KIND_ICON` (nombor 1). `hint_li` mengurutan SVG Blob mengikut urutan klik; bilangan klik ialah `hint_li.length`. `image` ialah WebP Blob animasi.
- `submit(seed, click_li, signal)` menerima koordinat imej asal yang digabungkan mengikut pusingan `[[x, y], ...]`. Pulangkan `[PASS]` untuk lulus. Apabila jawapan salah dan dipulangkan `[RETRY]`, komponen memanggil semula `load`; apabila dipulangkan `[RETRY, next]`, soalan seterusnya dipaparkan terus. `next` memiliki format pulangan yang sama dengan `load`.
- Apabila permintaan mengalami ralat, pengecualian dicetuskan; komponen yang masih terpasang akan mengambil soalan baharu selepas kiraan detik 3 saat. Kedua-dua panggilan balik menerima `AbortSignal` dan akan membatalkan permintaan semasa apabila dinyahpasang.

## Pemasangan dan Tetingkap Timbul

- `mount(dom, onDone?, challenge?)` mengembalikan fungsi nyahpasang. Panggil `onDone()` setelah berjaya.
- `open(signal?, challenge?, dom?)` membuka tetingkap timbul yang telah diikat; mengembalikan `true` setelah berjaya dan `false` setelah ditutup atau dibatalkan. Boleh menghantar soalan sedia ada dan bekas tetingkap timbul yang ditentukan.
- Untuk benaman, gunakan `const unmount = mount(dom, onDone)`; panggil `unmount()` apabila meninggalkan halaman.
- Jika hanya perlu benaman, boleh juga gunakan eksport lalai `Captcha(dom, load, submit, onDone?, challenge?)` dengan menghantar fungsi pengambilan soalan dan penyerahan mengikut kedudukan.
- Menghantar `challenge` yang telah dinyahkod boleh melangkau pengambilan soalan pertama.

## Demonstrasi Tempatan

Demonstrasi memuatkan fail statik daripada direktori `/captcha/` tapak dan menjalankan kod Rust yang dikongsi dengan pelayan dalam Web Worker. Susun atur, lukisan zarah, pengekodan WebP animasi, dan pengesahan klik semuanya diselesaikan dalam pelayar tanpa perlu menyepadukan antara muka perniagaan.

Mod benaman dan tetingkap timbul masing-masing menyimpan soalan semasa. Muat semula akan menggantikan soalan lama; jawapan salah atau tamat tempoh akan menjana soalan baharu. Menutup tetingkap timbul atau menyahpasang komponen akan menamatkan Worker yang sepadan.

Apabila mengemas kini demonstrasi, jalankan `./wasm.sh` dan `bun tests/wasm.js` dalam direktori `captcha_verify`, kemudian salin `captcha_verify.js` dan `captcha_verify_bg.wasm` daripada `npm/` ke `public/captcha/` tapak ini.

Semasa penyepaduan rasmi, pelayan menjana soalan dan jawapan pengesahan; pelayar memainkan animasi yang diterima secara langsung. Komponen hanya mengira semula koordinat imej asal berdasarkan kawasan imej soalan; penskalaan atau pemindahan baris tidak akan memasukkan bar petunjuk ke dalam kedudukan klik.
