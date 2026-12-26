# Kotak input kaca cair dengan label mengambang

Kotak input dengan label mengambang yang diimplementasikan sepenuhnya menggunakan CSS. Saat belum ada input, label tampil di tengah sebagai petunjuk placeholder; saat difokuskan atau sudah berisi konten, label mengecil dan bergeser ke atas secara mulus menjadi label di bagian atas. Selain itu, tersedia fungsi mounting ringan yang memperbarui label dan petunjuk di tempat saat beralih bahasa, tanpa kehilangan konten input maupun fokus.

## Poin-poin integrasi

Untuk mounting hanya diperlukan container. Secara default akan dibuat kotak teks kosong. `init(label, hint?)` mengatur label mengambang dan petunjuk fokus sekaligus. Nilai input, status wajib diisi, dan status dinonaktifkan dikontrol langsung melalui elemen input bawaan. Panggil `unmount()` sebelum menghapus form.

Untuk kata sandi, gunakan [InputPassword](https://webc.site/zh/ui/InputPassword). Untuk kode verifikasi, gunakan [InputCode](https://webc.site/zh/ui/InputCode). Baik kotak kata sandi maupun kotak kode verifikasi yang terikat ke akun yang sudah ada akan mengembalikan `[input, init, unmount]`.

## Contoh penggunaan

```js
const [in_email, initEmail, un_email] = Input(form, '', 'email'),
  [in_pass, initPass, un_pass] = InputPassword(form),
  [in_url, initUrl, un_url] = Input(form, DEFAULT_URL, 'url', 'Sm Mono'),
  un_t = $i18n((email, pass, pass_hint, verify_url) => {
    initEmail(email)
    initPass(pass, pass_hint(8))
    initUrl(verify_url)
  })
```

Struktur berikut dapat ditulis langsung pada halaman HTML statis untuk menggunakan kembali gaya CSS murni:

```html
<label class="Input">
  <input type="email" placeholder=" ">
  <span class="LgEllipsis">Email</span>
</label>
```

## Antarmuka dan parameter

- `Input(dom, val = '', type = 'text', cls = '')`: memount `<label class="Input">` ke `dom` dan mengembalikan `[ipt, init, unmount]`
- `ipt`：elemen `<input>` asli yang dapat dibaca-tulis langsung melalui `.value` atau diatur dengan `.disabled = true`
- `init(label, hint?)` memperbarui teks di tempat, sambil mempertahankan isi input dan fokus. Jika petunjuk dihilangkan, petunjuk lama dihapus, tetapi spasi yang diperlukan untuk transisi status CSS tetap dipertahankan.
- `unmount()`：melepas node dan membersihkan sumber daya

## Kelas gaya dan keterangan status

- `.Input`：kotak input kaca cair ber-label mengambang dengan tinggi default `52px`, mendukung penentuan posisi logis RTL serta halo fokus saat hover
- `.Input.Sm`：varian ringkas dengan tinggi `42px` dan radius sudut `10px`, cocok untuk bilah alat serta baris gabungan dalam formulir
- `.Input.Mono`：konten input beralih ke font monospace `--font-mono`, sementara label tetap menggunakan font sans-serif biasa
- `.Input.Err`：status validasi kesalahan; bingkai, halo fokus, kursor, dan label mengambang semuanya beralih ke warna merah peringatan
- `input:disabled`：secara otomatis menampilkan latar abu-abu transparan dan kursor nonaktif untuk status dinonaktifkan

## Kotak input gabungan

- `.InputStack` menata kontrol form secara vertikal sehingga pesan kesalahan muncul tepat di bawah kotak input yang bersangkutan. Jarak antar elemen dapat diubah melalui `--input-gap`.
- `.InputRow` menampilkan kotak input berdampingan dengan kontrol seperti pemilih kode negara dan tombol kode verifikasi; kotak input menempati sisa lebar yang tersedia.
- Secara default, impor `inputAction` dari `Input/action.js` dan gunakan bersama [Btn](https://webc.site/zh/ui/Btn). `inputAction(dom, icon, value?, type?, cls?)` mengembalikan `{ input, init, row, button, unmount }`. Masukkan nama kelas ikon untuk tombol, lalu atur nama aksesibilitas dan perilaku klik untuk tombol tersebut. Sakelar tampilan kata sandi dan pemilih tanggal menggunakan struktur yang sama.
- Setelah menambahkan `.InputGroup` pada baris gabungan, pesan kesalahan ditempatkan di bawah seluruh baris. Kode negara, tombol kode verifikasi, dan sakelar tampilan kata sandi tetap berada di posisi semula.

## Pesan kesalahan

Pesan lama disembunyikan saat pengguna mengetik. Konten yang sudah diisi diperiksa formatnya saat kehilangan fokus; kolom wajib yang kosong akan menampilkan pesan saat form dikirim atau saat `reportValidity()` dipanggil. Jika beberapa kolom salah secara bersamaan, fokus dikembalikan ke kolom error pertama. Pesan dihubungkan ke kotak input melalui `aria-errormessage`, sementara `aria-describedby` yang sudah ada tetap dipertahankan.

```js
const [name, label, drop] = Input(form),
  check = () => {
    const message = name.value.includes('@') ? 'Nama pengguna tidak boleh mengandung @' : ''
    inputValidity(name, message, false)
  },
  unmount = $un([$on(name, 'input', check), drop])

label('Nama pengguna')
inputRequired(name)
```

- `inputRequired(input)` mengatur kolom sebagai wajib diisi. Untuk kotak teks biasa yang tidak memiliki format kustom, nilai yang hanya berisi spasi juga ditolak. Untuk kata sandi, spasi yang dimasukkan pengguna tetap dipertahankan.
- `inputValidity(input, message, show?)` segera memperbarui validasi bawaan dan mengembalikan pesan yang saat ini ditampilkan. Saat pengguna mengetik, gunakan `false` untuk menunda tampilan pesan; untuk skenario yang memerlukan penayangan segera seperti memilih file yang salah, gunakan `true`. Saat mengganti bahasa, hilangkan parameter ketiga agar status tampilan tetap dipertahankan. String kosong menghapus error kustom, tetapi pemeriksaan wajib dan format bawaan tetap berlaku.
- `Input` secara otomatis mengaitkan pesan kesalahan. Untuk kontrol bawaan yang berdiri sendiri, setelah di-mount, panggil `const unbind = inputFeedback(input)`, misalnya pada pemilih file avatar. Panggil `unbind()` sebelum menghapusnya.
- Untuk hasil yang ditentukan oleh beberapa kolom secara bersama-sama, gunakan `errorBox('EditError')` untuk membuat elemen pesan tingkat form. Form akan menuliskan teks ke elemen ini saat terjadi kegagalan dan membersihkannya saat pengguna mengetik ulang atau mencoba lagi. Gangguan jaringan dan kegagalan penyimpanan tidak memengaruhi validasi bawaan pada kolom input.
