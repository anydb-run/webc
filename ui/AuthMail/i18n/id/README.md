# Plugin Login dan Registrasi Email

Plugin saluran email independen untuk [Auth](../Auth/), yang menyuntikkan login kata sandi email, pengiriman kode verifikasi, pengaturan ulang kata sandi, dan callback registrasi sesuai kebutuhan.

## Penggunaan

```js
import { use } from './ui/user/_.js'
import authMail from './ui/AuthMail/_.js'

const off = use(authMail(loginEmail, sendEmail, resetEmail, signupEmail))
```

- Parameter diteruskan berdasarkan urutan: `(login, send?, reset?, signup?)`.
- Saat `send` atau `signup` dihilangkan, tautan registrasi akan disembunyikan; saat `login`, `send`, atau `reset` dihilangkan, tautan pengaturan ulang kata sandi akan disembunyikan.
- Komponen kotak input email [Input](../Input/) hanya dimuat secara dinamis melalui `import` saat formulir email dibuka.
- Panggil `off()` untuk membatalkan pendaftaran plugin ini kapan saja; antarmuka Auth akan memperbarui bilah navigasi serta tautan registrasi/pengaturan ulang secara langsung.
