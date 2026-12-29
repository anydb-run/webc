# Pemalam Log Masuk Pihak Ketiga

Pemalam log masuk akaun pihak ketiga yang berasingan untuk [Auth](../Auth/), menyuntik callback kuasa dan senarai platform mengikut keperluan, serta memuatkan [DropBar](../DropBar/) secara dinamik apabila borang log masuk dibuka.

## Penggunaan

```js
import { use } from './ui/user/_.js'
import authOauth from './ui/AuthOauth/_.js'
import PROVIDER_LI from './ui/AuthOauth/provider_li.js'

const off = use(authOauth(authorize, PROVIDER_LI))
```

- Parameter dihantar mengikut kedudukan: `(authorize, provider_li)`.
- Setiap item berformat `[Nama paparan, Nama kelas CSS, ID digital platform]`; ID mesti mengelakkan `1` hingga `8`.
- `provider_li.js` mengandungi sembilan platform lazim berserta gaya ikon sepadan; apabila menyesuaikan platform, fail ini tidak perlu diimport.
