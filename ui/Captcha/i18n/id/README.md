# Captcha Klik Alur Cahaya

Sesuai urutan petunjuk di atas, klik tiga bentuk secara berurutan di dalam nebula yang bergerak. Klik angka yang sudah ditandai untuk membatalkan klik tersebut beserta klik setelahnya; klik tombol segarkan untuk mengganti soal.

Jalankan `webc add Captcha` untuk menginstal komponen, lalu sediakan soal dan hasil verifikasi melalui callback. Saat menggunakan backend [hix](https://crates.io/crates/hix), langsung jalankan `webc add Captcha.hix`. Lihat [Integrasi Captcha](https://webc.site/zh/ui/Captcha.hix).

## Integrasi Bawaan

Setelah menginisialisasi permintaan seluruh situs menggunakan [api](https://webc.site/zh/ui/api), `Captcha.hix/default.js` akan otomatis mengambil soal, membuka [Box](https://webc.site/zh/ui/Box), dan mencoba ulang permintaan asli dengan jawaban. Halaman tidak perlu lagi membuat pop-up atau mendaftarkan fungsi pengiriman.

## Integrasi Mandiri

Mengambil soal dan mengirim jawaban adalah operasi yang wajib. Setiap verifikasi diinisialisasi secara terpisah.

```js
import { init } from './ui/Captcha/_.js'

const [mount, open] = init(load, submit),
  passed = await open()
```

## Nilai Kembalian Pengambilan Soal dan Verifikasi

Kedua callback dapat langsung mengembalikan array atau mengembalikan array yang sama secara asinkron. Konstanta diimpor dari `./ui/Captcha/_.js`.

- `load(signal)` mengembalikan satu soal dalam bentuk `[seed, round_li, width, height]`. `seed` adalah pengenal soal yang dikirim kembali apa adanya saat pengiriman; lebar dan tinggi menggunakan piksel gambar asli.
- Setiap ronde dalam `round_li` berbentuk `[kind, hint_li, image]`. Nilai `kind` untuk soal pilih-klik adalah `KIND_ICON` (nomor 1). `hint_li` berisi Blob SVG yang diurutkan sesuai urutan klik; jumlah klik sebesar `hint_li.length`. `image` adalah Blob WebP animasi.
- `submit(seed, click_li, signal)` menerima koordinat gambar asli yang telah digabungkan per ronde, yaitu `[[x, y], ...]`. Jika berhasil, kembalikan `[PASS]`. Jika salah, kembalikan `[RETRY]` agar komponen memanggil `load` ulang; jika mengembalikan `[RETRY, next]`, soal berikutnya langsung ditampilkan. Format `next` sama dengan nilai kembalian `load`.
- Saat terjadi kesalahan pada permintaan, error akan dilemparkan. Komponen yang masih terpasang akan menghitung mundur 3 detik sebelum mengambil soal baru. Kedua callback menerima `AbortSignal`; saat unmount, permintaan yang sedang berjalan dibatalkan.

## Pemasangan dan Pop-up

- `mount(dom, onDone?, challenge?)` mengembalikan fungsi pelepasan. Setelah verifikasi berhasil, panggil `onDone()`.
- `open(signal?, challenge?, dom?)` membuka pop-up yang sudah terikat. Jika berhasil, mengembalikan `true`; jika ditutup atau dibatalkan, mengembalikan `false`. Anda dapat mengirimkan soal yang sudah ada serta kontainer pop-up yang ditentukan.
- Untuk penyematan, gunakan `const unmount = mount(dom, onDone)`; saat meninggalkan halaman, panggil `unmount()`.
- Jika hanya perlu penyemtan, Anda juga dapat menggunakan ekspor default `Captcha(dom, load, submit, onDone?, challenge?)`, dan tetap memasukkan fungsi pengambilan soal serta pengiriman sesuai urutan posisi.
- Mengirimkan `challenge` yang sudah didekodekan dapat melewati pengambilan soal pertama.

## Demonstrasi Lokal

Demo memuat file statis dari direktori `/captcha/` situs dan menjalankan kode Rust yang digunakan bersama server di dalam Web Worker. Tata letak, penggambaran partikel, pengodean WebP animasi, dan verifikasi klik semuanya selesai di browser, tanpa perlu mengintegrasikan antarmuka bisnis.

Mode embedded dan pop-up masing-masing menyimpan soal saat ini. Menyegarkan akan mengganti soal lama; jawaban salah atau kedaluwarsa akan membuat soal baru. Menutup pop-up atau unmount komponen akan menghentikan Worker terkait.

Saat memperbarui demo, jalankan `./wasm.sh` dan `bun tests/wasm.js` di direktori `captcha_verify`, lalu salin `captcha_verify.js` dan `captcha_verify_bg.wasm` dari `npm/` ke `public/captcha/` situs ini.

Pada integrasi produksi, server menghasilkan soal dan memverifikasi jawaban; browser langsung memutar animasi yang diterima. Komponen hanya mengonversi koordinat berdasarkan area gambar soal menjadi koordinat gambar asli; penskalaan atau pergantian baris tidak memasukkan bilah petunjuk ke posisi klik.
