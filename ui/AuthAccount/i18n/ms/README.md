# Pemalam pengurusan berbilang akaun

Pemalam senarai dan penukaran akaun berasingan untuk [Auth](../Auth/). Apabila belum berdaftar, [ManageList](../ManageList/), [Avatar](../Avatar/), [Pop](../Pop/) dan [Scroll](../Scroll/) tidak akan dimuatkan.

## Penggunaan

```js
import { use } from './ui/user/_.js'
import authAccount from './ui/AuthAccount/_.js'

const off = use(authAccount(renderAvatar))
```

- Parameter pilihan `renderAvatar(dom, avatar)` membolehkan anda menyesuaikan paparan avatar. Jika ditinggalkan, [Avatar](../Avatar/) akan digunakan secara lalai.
- Tindakan log masuk semula bagi akaun yang telah log keluar dalam senarai ditentukan secara dinamik oleh saluran yang sedang berdaftar dan pemalam pihak ketiga.
- Apabila pemalam ini belum berdaftar, `Auth` akan terus menuju ke borang log masuk tanpa memaparkan senarai akaun atau butang kembali ke senarai.
