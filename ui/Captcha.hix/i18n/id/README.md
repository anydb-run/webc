# Menambahkan kode verifikasi untuk permintaan hix

Backend Rust dari [hix](https://crates.io/crates/hix) menggunakan [hix_captcha](https://crates.io/crates/hix_captcha) untuk memproses permintaan kode verifikasi, serta [captcha_verify](https://crates.io/crates/captcha_verify) untuk membuat dan memeriksa soal. Di frontend, jalankan `webc add Captcha.hix` untuk menginstal komponen kode verifikasi sekaligus dependensi jaringannya.

## Demonstrasi lokal

Di direktori `demo` repositori Hix, jalankan `./build.sh`, lalu jalankan `PORT=18762 ./target/debug/hix_demo`. Demonstrasi interaktif di halaman ini mengambil soal nyata melalui `POST /captcha`, serta menampilkan dimensi gambar soal dan ukuran WebP-nya. Setelah semua titik diklik, panggil `todo.verify` untuk diverifikasi oleh Rust. Jika jawaban salah, soal baru akan diberikan, sedangkan data tugas yang belum selesai tetap tidak berubah.

Jika hanya ingin mencobanya di peramban, buka demonstrasi luring [Captcha](https://webc.site/zh/ui/Captcha).

## Konfigurasi default seluruh situs

Setelah menjalankan `webc add api`, panggil [init(url)](https://webc.site/zh/ui/api). `ui/Captcha.hix/default.js` sudah mengikat pop-up kode verifikasi. File ini hanya bertanggung jawab mengonfigurasi fungsi pengambilan soal; jawaban dikirimkan kembali ke RPC asli oleh adaptor.

Permintaan yang memerlukan verifikasi akan diatur antrean secara berurutan. Pop-up dan komponen kode verifikasi baru dibuka saat giliran permintaan saat ini tiba; selama proses berlangsung, teks `Load` ditampilkan. Jika permintaan dibatalkan atau situs dinonaktifkan, kode verifikasi yang sudah kedaluwarsa tidak akan dipasang.

## Mengaktifkan kode verifikasi secara terpisah

```js
import http from './ui/net/default.js'
import rpc from './ui/hix/default.js'
import captcha from './ui/Captcha.hix/default.js'
import { $un } from './ui/dom/_.js'

const url = 'https://api.example.com/v1',
  [send, offHttp] = http(url),
  unset = $un([offHttp, rpc(url, send), captcha()])
```

## Menyesuaikan pengambilan soal

Sunting `ui/Captcha.hix/default.js`. `init(fetchChallenge)` mendaftarkan fungsi pengambilan soal dan mengembalikan fungsi pembatalan. `load(signal)` bawaan menerima `AbortSignal` dan mengembalikan `Promise<Uint8Array>`.

```js
import { fBin } from '../net/_.js'
import { init } from './_.js'

const load = (signal) => fBin('/captcha', { method: 'POST', signal })

export default () => init(load)
```

## Pemilihan titik dengan animasi cahaya

Secara default, setiap soal hanya memiliki satu putaran. Komponen ini langsung menyerahkan animasi WebP yang dikembalikan server kepada peramban untuk diputar, menampilkan tiga ikon petunjuk secara berurutan. Setelah pengguna mengklik semua titik, adaptor mengodekan pengenal soal dan koordinat gambar asli sebagai jawaban, lalu mencoba kembali pemanggilan saat ini. Saat soal diganti, alamat sementara animasi dan gambar petunjuk sebelumnya akan dibebaskan.

## Hasil pengambilan dan pengiriman soal

- Isi respons `POST /captcha` adalah soal biner hix. Adaptor mendekodenya menjadi `[seed, round_li, width, height]` dan menyerahkannya ke [Captcha](https://webc.site/zh/ui/Captcha). Jika permintaan gagal, error akan dilempar.
- `send(answer)` mencoba kembali RPC asli menggunakan jawaban yang telah dikodekan. Jika kode verifikasi muncul lagi, byte soal akan dikembalikan; larik byte kosong menandakan soal perlu diambil ulang. Nilai `true` menandakan proses kode verifikasi telah selesai; hasil bisnis atau error dari RPC asli tetap diterima oleh pemanggil semula.
- Permintaan biasa atau permintaan streaming akan otomatis menampilkan pop-up saat menerima `STATE_CAPTCHA` pada frame pertama. Jika soal sudah tersedia, soal langsung ditampilkan; jika soal tidak ada atau tombol penyegaran diklik, permintaan `POST https://api.example.com/v1/captcha` baru akan dikirim.
- Klien dapat mencoba kembali pemanggilan asli secara terpisah dengan menulis jawaban ke `extra_li` di badan permintaan, dengan tipe `EXTRA_CAPTCHA_ANSWER`. Jawaban digunakan langsung dalam bentuk biner, sedangkan ekstensi lainnya tetap tidak berubah. Jika jawaban salah, soal akan diganti di pop-up yang sama. Jika verifikasi harus dilakukan sebelum mengirimkan permintaan bisnis, panggil `reqCap` atau `streamCap`.
- Beberapa permintaan akan menampilkan pop-up secara berurutan, dan masing-masing mengirimkan jawabannya sendiri. Saat pop-up ditutup, permintaan terkait akan berakhir dengan `AbortError`. Sebelum beralih situs, panggil `unset()` untuk menutup pop-up, membatalkan antrean, dan menonaktifkan konfigurasi.
