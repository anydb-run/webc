# Menggabungkan pengaturan akun sesuai kebutuhan

Gunakan `init(load)` untuk membuat halaman pengaturan, lalu `push` bidang-bidang sesuai urutan tampilan. Setiap instans dikonfigurasi secara independen; bidang yang tidak ditambahkan tidak akan ditampilkan. Konfigurasi minimal hanya memerlukan satu bidang.

```js
const settings = init(load).push(nameField(rename))
```

Saat halaman pengaturan dibuka, tampilkan `Load` terlebih dahulu, lalu tampilkan ringkasan setelah data siap. Menu dan kotak konfirmasi penghapusan baru dimuat saat daftar kontak dibuka; tampilkan `Load` selama proses pemuatan. Komponen input nomor ponsel, kode verifikasi, kata sandi, atau pemotongan gambar yang sesuai baru dimuat saat masuk ke halaman edit. Selama menunggu, pengguna dapat kembali; hasil yang datang terlambat tidak akan menimpa halaman saat ini.

Sakelar "Sudah punya avatar" dalam demo digunakan untuk membandingkan dua cara masuk: unggah dan potong. Jika dimatikan lalu dinyalakan kembali, avatar yang terakhir disimpan akan dipulihkan. Sakelar ini hanya memengaruhi demo; saat diintegrasikan, status tampilan ditentukan oleh alamat avatar dalam data.

## Menggabungkan bidang

`push(...field_li)` mengembalikan fungsi mount yang sama dan mendukung pemanggilan berantai. Jika bidang ditambahkan saat halaman sedang terbuka, input yang sudah ada dan hitung mundur kode verifikasi akan tetap dipertahankan.

```js
const settings = init(load)
  .push(avatarField(upload), nameField(rename))
  .push(emailField(sendEmail, saveEmail, primaryEmail, removeEmail))
  .push(phoneField(sendPhone, savePhone, primaryPhone, removePhone))
  .push(passwordField(changePassword))

const off = initAuth(accountLi, switchAccount, signout, signoutAll, forget, settings)
```

`initAuth` adalah `init` dari [Auth](https://webc.site/zh/ui/Auth). Anda juga dapat langsung memanggil `const unmount = settings(dom, uid, onSaved, onBack)`. Jika `onBack` diteruskan, tombol kembali akan ditampilkan di halaman utama. Setelah berhasil disimpan, panggil `onSaved` opsional untuk memberitahu bagian luar agar menyegarkan daftar akun. Panggil `unmount()` saat meninggalkan halaman.

## Cara mengedit

- Saat tidak ada avatar, tampilkan "Avatar". Klik teks atau ikon pensil untuk langsung memilih gambar. Jika sudah ada avatar, klik gambar atau ikon pensil untuk masuk ke [ImgCrop](https://webc.site/zh/ui/ImgCrop), di mana Anda dapat memotong ulang atau mengganti gambar. Avatar baru hanya diperbarui setelah disimpan.
- Nama pengguna diedit langsung di tempat menggunakan [InlineEdit](https://webc.site/zh/ui/InlineEdit). Tekan Enter untuk menyimpan, Esc untuk membatalkan.
- Kata sandi dan informasi kontak diedit di halaman terpisah. Saat kembali, konten yang belum dikirimkan akan dibuang. Halaman utama pengaturan hanya menampilkan email utama dan nomor ponsel utama.

## Membaca data

`load(uid, signal)` mengembalikan `[nama pengguna, daftar email, daftar nomor ponsel, alamat avatar, apakah kata sandi sudah diatur]`. Setiap informasi kontak berbentuk `[nilai, apakah utama]`. Setiap jenis informasi kontak hanya boleh memiliki satu item utama; daftar kosong menggunakan `[]`, dan tidak ada avatar menggunakan string kosong. Jangan mengembalikan kata sandi.

```js
const profile = [
  'Mira',
  [['mira@example.com', true], ['work@example.com', false]],
  [['+8613900000000', true]],
  '/avatar/mira.webp',
  true
]
```

`uid` adalah ID pengguna dari baris yang saat ini membuka pengaturan, yang mungkin berbeda dari akun saat ini. Sisi server harus memeriksa status login dan hak akses operasi berdasarkan ID tersebut. Jika pemuatan gagal, dapat dicoba kembali. Saat meninggalkan halaman pengaturan, proses pemuatan akan dibatalkan dan hasil yang datang terlambat akan diabaikan.

## Simpan Data

Callback dapat langsung mengembalikan hasil atau mengembalikan Promise. Kecuali untuk unggah dan kirim kode verifikasi, penyimpanan berhasil mengembalikan `1`, penolakan mengembalikan `0`, dan pengecualian permintaan dilempar langsung. Saat gagal, input dipertahankan. Pengiriman berulang dilarang selama proses penyimpanan. Setelah kembali atau menutup dialog, operasi yang telah dikirim tetap dilanjutkan dan setelah berhasil, notifikasi pembaruan eksternal tetap dikirim.

- `rename(uid, name)` menyimpan nama pengguna dengan mengabaikan spasi di awal dan akhir, yang sesuai dengan nama tampilan di daftar akun.
- `upload(uid, file)` menerima file PNG 512 × 512 yang sudah dipotong. Berhasil mengembalikan URL avatar yang dapat ditampilkan, gagal mengembalikan string kosong. Gunakan `avatarField(upload, renderAvatar)` untuk menyesuaikan tampilan avatar; `renderAvatar(dom, url)` mengembalikan fungsi unmount. Alamat avatar harus dapat dibaca oleh canvas. Jika nilai tampilan berupa identifikasi sumber daya, dapat menambahkan parameter ketiga `source(value, container)` yang mengembalikan alamat gambar yang dapat dibaca.
- Parameter keempat `avatarField(upload, renderAvatar, source, min_size)` menentukan panjang sisi minimum pemotongan pada gambar asli. Secara default, 256 piksel dipertahankan dengan rasio tampilan 2×. Saat menggunakan rendering default, dapat ditulis `avatarField(upload, undefined, undefined, 320)`. Penyimpanan tidak dapat dilakukan jika penguraian gambar gagal atau ukuran tidak mencukupi.
- `changePassword(uid, current, next)` untuk mengubah kata sandi. Saat pertama kali menetapkan kata sandi, `current` berupa string kosong. Antarmuka memverifikasi dua kali kata sandi baru, dan sisi server memvalidasi kata sandi saat ini serta kata sandi baru.

## Beberapa Email dan Nomor Telepon

Kedua jenis kontak berbagi set operasi yang sama. Klik pensil pertama kali langsung menambah. Jika sudah ada catatan, klik pensil untuk masuk ke daftar manajemen; tombol plus di bagian bawah dapat menambah lebih banyak catatan. Setiap entri dapat diedit. Menu pada item non-utama dapat menetapkan sebagai utama atau konfirmasi penghapusan. Untuk menghapus item utama, tetapkan item lain sebagai utama terlebih dahulu.

- `send(uid, value, signal)` mengirim kode verifikasi ke alamat email atau nomor telepon baru, mengembalikan jumlah detik tunggu pengirim ulang. Kegagalan pengiriman melempar pengecualian. Pembatalan pengeditan menghentikan pengiriman. Nomor telepon mencakup kode area internasional, misalnya `+8613900000000`.
- `save(uid, previous, value, code)` memvalidasi dan menambahkan atau mengganti kontak. Saat menambahkan, `previous` berupa string kosong, dan entri pertama otomatis menjadi item utama. Saat mengganti, status utama sebelumnya dipertahankan.
- `primary(uid, value)` menetapkan nilai yang ditentukan sebagai item utama tunggal untuk tipe tersebut. Item utama sebelumnya dipertahankan sebagai item biasa.
- `remove(uid, value)` menghapus item non-utama.

## Ekstensi

`settings.push(customField)` menambahkan komponen kustom. `customField(dom, uid, profile, onSaved, open)` menerima node mount, ID pengguna, profil saat ini, callback pembaruan, dan fungsi untuk membuka sub-halaman. Komponen dapat menggabungkan [EditRow](https://webc.site/zh/ui/EditRow), memanggil `onSaved?.()` setelah penyimpanan berhasil, dan mengembalikan fungsi unmount untuk melepaskan listener dan resource miliknya.

Panggil `open(view)` untuk masuk ke sub-halaman. `view(body, setTitle, back)` memuat konten di dalam `body`, memanggil `setTitle(text)` untuk memperbarui judul, dan mengembalikan fungsi unmount. Panggil `back()` saat penyimpanan berhasil atau dibatalkan. Untuk halaman berlapis, gunakan `open(view, previous)` untuk menentukan cara membangun ulang halaman sebelumnya; jika diabaikan, kembali ke halaman beranda pengaturan.
