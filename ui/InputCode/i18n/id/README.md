# Masukan Kode Verifikasi dan Hitung Mundur Pengiriman Ulang

Jalankan `webc add InputCode`. Satu komponen memasang dua kotak masukan untuk akun dan kode verifikasi, serta mengatur dua baris teks sekaligus.

```js
const [[email, code], init, unmount] = InputCode(form, sendCode)
init('Email', 'Kode Verifikasi', 'Silakan masukkan kode verifikasi dari email')
code.required = true
```

- `InputCode(dom, sendCode, type = 'email')` secara default menggunakan email, dan akun wajib diisi. Jika format salah, pesan peringatan muncul di bawah kolom akun dan pengiriman dihentikan. Untuk formulir SMS, masukkan `'tel'`, lalu panggil `init('Nomor Telepon', 'Kode Verifikasi', 'Silakan masukkan kode verifikasi dari SMS')`.
- `init(account_label, code_label, hint?)` memperbarui label kedua baris dan pesan petunjuk kode verifikasi secara langsung. Jika petunjuk dihilangkan, petunjuk lama dihapus. Saat beralih bahasa, nilai masukan, fokus, dan hitung mundur tetap dipertahankan.
- `sendCode(account, signal)` menerima string email atau nomor telepon yang sudah dihapus spasi di awal dan akhir, serta `AbortSignal`. Fungsi ini dapat langsung mengembalikan jumlah detik penantian, atau mengembalikan `Promise<number>`. Versi demo secara default mengembalikan `60`, artinya pengiriman ulang baru dapat dilakukan setelah 60 detik. Saat diintegrasikan secara resmi, gunakan jumlah detik yang dikembalikan oleh server.
- Hanya angka positif yang memulai hitung mundur. Nilai `0` berarti kode belum dikirim; jika terjadi kesalahan, tombol menampilkan petunjuk untuk mencoba lagi. Selama pengiriman berlangsung, tombol menampilkan animasi [Load](https://webc.site/zh/ui/Load). Setelah berhasil, tombol menampilkan 「Sudah Terkirim」 dan [hitung mundur lingkaran](https://webc.site/zh/ui/Countdown). Petunjuk pengiriman ulang dapat dilihat saat kursor diarahkan, disentuh, atau saat fokus menggunakan keyboard. Pengiriman tidak dapat diulang selama proses pengiriman dan hitung mundur. Saat komponen dilepas, permintaan pengiriman dibatalkan.
- Setelah berhasil dikirim, fokus dialihkan ke kotak masukan kode verifikasi. `code.value` berupa string dan mempertahankan angka nol di awal. Saat akun diganti atau setelah pengiriman berhasil, kode verifikasi lama beserta pesan kesalahannya dihapus. Saat kembali ke akun sebelumnya, sisa waktu hitung mundur dipulihkan.
- `unmount()` melepaskan kedua baris, membatalkan permintaan, serta membersihkan kode verifikasi, timer, dan listener.

## Formulir Sudah Memiliki Kotak Masukan Akun

Dalam contoh ini, `initSender` adalah `init` yang diekspor oleh komponen ini.

```js
const mount = initSender(sendCode),
  [code, init, unmount] = mount(form, account)
init('Kode Verifikasi', 'Silakan masukkan kode verifikasi dari email')
```

`account` adalah kotak masukan native yang sudah ada dan dikelola oleh formulir. Dengan menggunakan `mount` yang sama, hitung mundur dapat dipertahankan antar formulir. Buat pengirim terpisah untuk login SMS, pendaftaran, dan pengaturan ulang kata sandi, sehingga masing-masing memiliki penghitungan waktu yang independen.

Saat menggabungkan [InputPhone](https://webc.site/zh/ui/InputPhone), gunakan `mount(form, phone.input, phone.number)`. Parameter ketiga yang bersifat opsional adalah fungsi untuk membaca string akun; fungsi ini digunakan untuk pengiriman, pengecekan perubahan akun, dan hitung mundur dengan mengembalikan nomor lengkap.
