# Plugin Login Otorisasi Pihak Ketiga

Plugin login akun pihak ketiga independen untuk [Auth](../Auth/), yang menyuntikkan callback otorisasi dan daftar platform sesuai kebutuhan, serta memuat [DropBar](../DropBar/) secara dinamis saat formulir login dibuka.

## Penggunaan

```js
import { use } from './ui/user/_.js'
import authOauth from './ui/AuthOauth/_.js'
import PROVIDER_LI from './ui/AuthOauth/provider_li.js'

const off = use(authOauth(authorize, PROVIDER_LI))
```

- Parameter dimasukkan berdasarkan posisi: `(authorize, provider_li)`.
- Setiap item berformat `[nama tampilan, kelas CSS, ID numerik platform]`, ID harus menghindari `1` hingga `8`.
- `provider_li.js` sudah menyertakan sembilan platform umum beserta gaya ikon pendampingnya; untuk platform kustom, file ini tidak perlu diimpor.
