# Plugin Login Ponsel dan SMS

Plugin saluran ponsel independen untuk [Auth](../Auth/), yang menyuntikkan login SMS, login kata sandi ponsel, pengiriman kode verifikasi, pengaturan ulang kata sandi, dan callback pendaftaran sesuai kebutuhan.

## Penggunaan

```js
import { use } from './ui/user/_.js'
import authSms from './ui/AuthSms/_.js'

const off = use(
  authSms(loginSms, loginPhone, sendSms, resetPhone, signupPhone, 'auth')
)
```

- Parameter diteruskan berdasarkan urutan: `(smsLogin?, phoneLogin?, send?, reset?, signup?, phone_name = 'auth')`.
- Saat login kata sandi ponsel dan login SMS diaktifkan secara bersamaan, tab atas akan memuat [DropChoice](../DropChoice/) secara dinamis sesuai kebutuhan untuk menyediakan peralihan metode sub.
- Saat hanya salah satu metode yang diaktifkan, `DropChoice` tidak akan dimuat.
- [InputPhone](../InputPhone/) baru dimuat secara dinamis melalui `import` saat formulir ponsel dibuka.
