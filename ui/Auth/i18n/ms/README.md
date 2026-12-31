# Cangkang Log Masuk dan Akaun yang Boleh Dipasang

`Auth` bertanggungjawab untuk tetingkap timbul log masuk, pendaftaran, dan penetapan semula kata laluan, serta penyusunan aliran proses terbenam. Ia sendiri tidak mengandungi sebarang pelaksanaan saluran, platform pihak ketiga, atau senarai akaun yang khusus. Pengurusan status, siaran, dan pemalar protokol terletak dalam modul skrip tulen [user](../user/), manakala keupayaan khusus didaftarkan mengikut keperluan melalui `use(...)`:

- [AuthAccount](../AuthAccount/): senarai berbilang akaun, penukaran, log keluar, dan pembuangan
- [AuthMail](../AuthMail/): log masuk kata laluan e-mel, pendaftaran, dan penetapan semula kata laluan
- [AuthSms](../AuthSms/): log masuk kata laluan telefon, log masuk kod pengesahan SMS, pendaftaran, dan penetapan semula kata laluan
- [AuthOauth](../AuthOauth/): log masuk melalui kebenaran akaun pihak ketiga

## Pemuatan & Pengalihan

- Apabila dibuka, baca akaun dan muat antara muka secara serentak. Jika snapshot akaun sedia ada, terus masuk ke langkah yang bersesuaian.
- Tab bar, sub-menu, dan kotak input bagi langkah semasa dimuatkan secara serentak, berkongsi satu [Load](../Load/). Apabila menukar kaedah log masuk, tab bar yang telah dimuatkan masih boleh digunakan; setelah meninggalkan langkah, keputusan yang tiba lewat diabaikan.
- Apabila log masuk pihak ketiga diaktifkan, butang kebenaran dan borang log masuk dimuatkan secara serentak. Borang boleh diisi sebaik sahaja sedia; jika butang kebenaran gagal dimuatkan, ia boleh dicuba semula secara berasingan. Apabila hanya log masuk pihak ketiga yang tersedia, penunjuk pemuatan dipaparkan olehnya.
- Kod kawasan telefon, kod pengesahan, dan kandungan terma dimuatkan semasa diperlukan. Apabila menukar semula kaedah log masuk yang telah dimuatkan, terus guna semula cache.

## Penggunaan Asas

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

- Apabila hanya satu kaedah log masuk diaktifkan (contohnya, hanya mendaftar `AuthMail`), bar penukaran `TabLine` tidak dipaparkan di bahagian atas.
- Apabila hanya satu saluran yang tersedia untuk pendaftaran atau penetapan semula kata laluan, klikan akan terus membawa pengguna ke borang yang sepadan dan melangkau halaman pemilihan saluran. Apabila terdapat dua atau lebih saluran, halaman pemilihan dinamik dipaparkan. Apabila tiada saluran yang tersedia, butang akses disembunyikan.
- Apabila `AuthAccount` belum didaftarkan, aplikasi akan terus membuka borang log masuk dan butang untuk kembali ke senarai akaun tidak dipaparkan.
- Instans terpencil yang berasingan menggunakan `authBind()`, yang mengembalikan `[init, onAuth, authRefresh, setBroadcast, Auth, authDialog, use]`.

## Demonstrasi dan Suis Keupayaan

Halaman demonstrasi menyediakan lima suis: "Pengurusan Akaun", "E-mel", "Kata Laluan Telefon", "SMS", dan "Log Masuk Pihak Ketiga". Suis ini memanggil `use(...)` secara masa nyata untuk menukar pemalam yang telah didaftarkan, bagi mengesahkan perubahan pada bar navigasi, halaman pemilihan saluran pendaftaran/penetapan semula kata laluan, dan senarai akaun.
