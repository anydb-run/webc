# Plugin Manajemen Multi-Akun

Plugin daftar dan pengalih akun independen untuk [Auth](../Auth/); jika belum terdaftar, [ManageList](../ManageList/), [Avatar](../Avatar/), [Pop](../Pop/), dan [Scroll](../Scroll/) tidak akan dimuat.

## Cara Penggunaan

```js
import { use } from './ui/user/_.js'
import authAccount from './ui/AuthAccount/_.js'

const off = use(authAccount(renderAvatar))
```

- Parameter opsional `renderAvatar(dom, avatar)` untuk kustomisasi rendering avatar; jika dilewati, secara default menggunakan [Avatar](../Avatar/).
- Aksi login ulang untuk akun yang telah keluar dalam daftar ditentukan secara dinamis oleh kanal terdaftar dan plugin pihak ketiga yang aktif saat ini.
- Jika plugin ini tidak terdaftar, `Auth` langsung membuka formulir login tanpa menampilkan daftar akun dan tombol kembali ke daftar.
