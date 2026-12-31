# Pemalam log masuk dan pendaftaran e-mel

Pemalam saluran e-mel berasingan untuk [Auth](../Auth/), yang menyuntik log masuk kata laluan e-mel, penghantaran kod pengesahan, tetapan semula kata laluan dan panggilan balik pendaftaran mengikut keperluan.

## Penggunaan

```js
import { use } from './ui/user/_.js'
import authMail from './ui/AuthMail/_.js'

const off = use(authMail(loginEmail, sendEmail, resetEmail, signupEmail))
```

- Parameter dihantar mengikut kedudukan: `(login, send?, reset?, signup?)`.
- Apabila `send` atau `signup` ditinggalkan, pautan pendaftaran akan disembunyikan; apabila `login`, `send` atau `reset` ditinggalkan, pautan tetapan semula kata laluan akan disembunyikan.
- Komponen kotak input e-mel [Input](../Input/) hanya dimuatkan mengikut keperluan melalui `import` dinamik apabila borang e-mel dibuka.
- Panggil `off()` untuk menyahpasang pemalam ini pada bila-bila masa; antara muka Auth akan mengemas kini bar navigasi serta pautan pendaftaran/tetapan semula secara masa nyata.
