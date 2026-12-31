# Cangkang Login dan Akun yang Dapat Disematkan

`Auth` bertanggung jawab atas login, pendaftaran, jendela pop-up reset kata sandi, serta orkestrasi alur yang disematkan. Modul ini sendiri tidak memuat implementasi kanal spesifik, platform pihak ketiga, maupun daftar akun. Manajemen status, siaran, dan konstanta protokol berada di modul skrip murni [user](../user/), sedangkan kemampuan spesifik didaftarkan sesuai kebutuhan melalui `use(...)`:

- [AuthAccount](../AuthAccount/): daftar multi-akun, pengalihan, keluar, dan penghapusan
- [AuthMail](../AuthMail/): login kata sandi email, pendaftaran, dan reset kata sandi
- [AuthSms](../AuthSms/): login kata sandi ponsel, login kode verifikasi SMS, pendaftaran, dan reset kata sandi
- [AuthOauth](../AuthOauth/): login otorisasi akun pihak ketiga

## Memuat dan beralih

- Saat dibuka, akun dan antarmuka pemuatan dibaca secara paralel. Jika sudah ada snapshot akun, langsung masuk ke langkah yang sesuai.
- Panel tab, sub-menu, dan kotak input pada langkah saat ini dimuat secara paralel dengan menggunakan satu [Load](../Load/) yang sama. Saat beralih metode login, panel tab yang sudah dimuat tetap dapat dioperasikan; setelah meninggalkan langkah, hasil yang datang terlambat akan diabaikan.
- Saat login pihak ketiga diaktifkan, tombol otorisasi dan formulir login dimuat secara paralel. Formulir dapat langsung diisi setelah tersedia; jika pemuatan tombol otorisasi gagal, dapat dicoba ulang secara terpisah. Hanya saat login pihak ketiga yang tersedia, pesan pemuatan ditampilkan olehnya.
- Kode area ponsel, kode verifikasi, dan isi perjanjian dimuat sesuai kebutuhan. Saat beralih berulang kali ke metode login yang sudah dimuat, cache digunakan kembali secara langsung.

## Penggunaan Dasar

```js
import { init, onAuth, use } from './ui/user/_.js'
import { authOpen } from './ui/Auth/_.js'
import authAccount from './ui/AuthAccount/_.js'
import authMail from './ui/AuthMail/_.js'

init(accountLi, switchAccount, signout, signoutAll, forget, settings, agreementUrl)
use(
  authAccount(),
  authMail(loginEmail, sendEmail, resetEmail, signupEmail)
)
const off = onAuth((uid, rows) => {
  console.log(uid, rows)
})
```

- Jika hanya satu metode login yang diaktifkan (misalnya hanya mendaftarkan `AuthMail`), bilah `TabLine` untuk pengalihan tidak akan ditampilkan di bagian atas.
- Saat hanya ada satu kanal yang tersedia untuk pendaftaran atau reset kata sandi, klik pada opsi tersebut akan langsung membuka formulir terkait dan melewati halaman pemilihan kanal. Jika terdapat dua kanal atau lebih, halaman pemilihan dinamis akan ditampilkan. Jika tidak ada kanal yang tersedia, tombol akses akan disembunyikan.
- Jika `AuthAccount` belum didaftarkan, setelah dibuka, aplikasi langsung masuk ke formulir login tanpa menampilkan tombol kembali ke daftar akun.
- Instans yang diisolasi secara mandiri menggunakan `authBind()`, yang mengembalikan `[init, onAuth, authRefresh, setBroadcast, Auth, authDialog, use]`.

## Demo dan Sakelar Kemampuan

Halaman demo menyediakan lima sakelar, yaitu "Manajemen Akun", "Email", "Kata Sandi Ponsel", "SMS", dan "Login Pihak Ketiga". Sakelar ini memanggil `use(...)` secara real-time untuk beralih antara plugin yang telah didaftarkan, guna memverifikasi perubahan pada bilah navigasi, halaman pemilihan kanal pendaftaran/reset kata sandi, serta daftar akun.
