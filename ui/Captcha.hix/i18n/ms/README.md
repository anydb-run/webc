# Sambungkan kod pengesahan untuk permintaan hix

Belah belakang Rust bagi [hix](https://crates.io/crates/hix) menggunakan [hix_captcha](https://crates.io/crates/hix_captcha) untuk memproses permintaan kod pengesahan, serta [captcha_verify](https://crates.io/crates/captcha_verify) untuk menjana dan mengesahkan soalan. Di bahagian hadapan, jalankan `webc add Captcha.hix` untuk memasang komponen kod pengesahan dan kebergantungan rangkaian secara serentak.

## Demonstrasi tempatan

Di dalam direktori `demo` pada repositori Hix, jalankan `./build.sh`, kemudian laksanakan `PORT=18762 ./target/debug/hix_demo`. Demonstrasi interaktif di halaman ini memperoleh soalan sebenar melalui `POST /captcha`, serta memaparkan saiz imej soalan dan saiz WebP. Selepas semua titik diklik, ia memanggil `todo.verify` untuk disahkan oleh Rust. Jika jawapan salah, soalan baharu akan diberikan, manakala data tugasan yang belum selesai dikekalkan.

Jika hanya ingin mencubanya dalam pelayar, buka demonstrasi luar talian [Captcha](https://webc.site/zh/ui/Captcha).

## Konfigurasi lalai untuk seluruh tapak

Selepas menjalankan `webc add api`, panggil [init(url)](https://webc.site/zh/ui/api). Fail `ui/Captcha.hix/default.js` telah dipautkan kepada tetingkap timbul kod pengesahan. Ia hanya bertanggungjawab untuk mengkonfigurasi fungsi pengambilan soalan; jawapan diserahkan kembali kepada RPC asal oleh penyesuai.

Permintaan yang memerlukan pengesahan disusun mengikut giliran. Tetingkap timbul hanya dibuka dan komponen kod pengesahan dimuatkan apabila giliran permintaan semasa tiba, dengan paparan `Load` sepanjang proses. Jika permintaan dibatalkan atau tapak dinyahlog masuk, kod pengesahan yang telah luput tidak akan dipasang.

## Aktifkan kod pengesahan secara berasingan

```js
import http from './ui/net/default.js'
import rpc from './ui/hix/default.js'
import captcha from './ui/Captcha.hix/default.js'
import { $un } from './ui/dom/_.js'

const url = 'https://api.example.com/v1',
  [send, offHttp] = http(url),
  unset = $un([offHttp, rpc(url, send), captcha()])
```

## Sesuaikan pengambilan soalan

Edit `ui/Captcha.hix/default.js`. `init(fetchChallenge)` mendaftar fungsi pengambilan soalan dan mengembalikan fungsi nyahlog masuk. `load(signal)` lalai menerima `AbortSignal` dan mengembalikan `Promise<Uint8Array>`.

```js
import { fBin } from '../net/_.js'
import { init } from './_.js'

const load = (signal) => fBin('/captcha', { method: 'POST', signal })

export default () => init(load)
```

## Klik titik bercahaya

Secara lalai, setiap soalan mempunyai satu pusingan. Komponen ini menghantar animasi WebP yang dikembalikan oleh pelayan terus kepada pelayar untuk dimainkan, memaparkan tiga ikon petunjuk mengikut urutan. Selepas pengguna mengklik sehingga penuh, penyesuai mengekodkan pengecam soalan dan koordinat imej asal sebagai jawapan, kemudian mencuba semula panggilan semasa. Apabila soalan ditukar, alamat sementara bagi animasi dan imej petunjuk sebelumnya akan dibebaskan.

## Hasil pengambilan dan penyerahan soalan

- Badan respons bagi `POST /captcha` ialah soalan binari hix. Penyesuai menyahkodkannya kepada `[seed, round_li, width, height]` dan menyerahkannya kepada [Captcha](https://webc.site/zh/ui/Captcha). Jika permintaan gagal, ralat akan dicetuskan.
- `send(answer)` menggunakan jawapan yang telah dikodkan untuk mencuba semula RPC asal. Apabila kod pengesahan ditemui sekali lagi, ia mengembalikan bait soalan; tatasusunan bait kosong menandakan soalan perlu diambil semula. Nilai `true` yang dikembalikan menandakan proses kod pengesahan telah tamat; hasil perniagaan atau ralat RPC asal masih diterima oleh pemanggil asal.
- Apabila bingkai pertama bagi permintaan biasa atau permintaan penstriman menerima `STATE_CAPTCHA`, tetingkap timbul akan dibuka secara automatik. Jika soalan sedia ada, ia akan dipaparkan terus; jika soalan tiada atau butang muat semula diklik, permintaan akan dibuat kepada `POST https://api.example.com/v1/captcha`.
- Pelanggan boleh mencuba semula panggilan asal secara berasingan dengan menulis jawapan ke dalam `extra_li` pada badan permintaan, dengan jenis `EXTRA_CAPTCHA_ANSWER`. Jawapan digunakan secara binari terus, manakala sambungan lain dikekalkan. Jika jawapan salah, soalan baharu akan dipaparkan dalam tetingkap timbul yang sama. Apabila pengesahan perlu dilakukan sebelum menghantar permintaan perniagaan, panggil `reqCap` atau `streamCap`.
- Beberapa permintaan akan membuka tetingkap timbul secara berurutan, dan setiap satunya menyerahkan jawapan sendiri. Apabila tetingkap timbul ditutup, permintaan yang sepadan akan berakhir dengan `AbortError`. Sebelum menukar tapak, panggil `unset()` untuk menutup tetingkap timbul, membatalkan barisan, dan menyahkonfigurasi tetapan.
