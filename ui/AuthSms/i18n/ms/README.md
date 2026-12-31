# Pemalam Log Masuk Telefon dan SMS

Pemalam saluran telefon bebas untuk [Auth](../Auth/), menyuntik log masuk SMS, log masuk kata laluan telefon, penghantaran kod pengesahan, penetapan semula kata laluan dan panggilan balik pendaftaran mengikut keperluan.

## Penggunaan

```js
import { use } from './ui/user/_.js'
import authSms from './ui/AuthSms/_.js'

const off = use(
  authSms(loginSms, loginPhone, sendSms, resetPhone, signupPhone, 'auth')
)
```

- Parameter dihantar mengikut kedudukan: `(smsLogin?, phoneLogin?, send?, reset?, signup?, phone_name = 'auth')`.
- Apabila log masuk kata laluan telefon dan log masuk SMS diaktifkan serentak, tab atas akan memuatkan [DropChoice](../DropChoice/) secara dinamik mengikut keperluan untuk penukaran kaedah sub.
- Apabila hanya satu kaedah diaktifkan, `DropChoice` tidak akan dimuatkan.
- [InputPhone](../InputPhone/) hanya dimuatkan mengikut keperluan melalui `import` dinamik apabila borang telefon dibuka.
