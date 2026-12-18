# Kotak dialog login terbuka otomatis saat RPC memerlukan login

Jalankan `webc add Auth.hix` untuk menginstal [Auth](https://webc.site/zh/ui/Auth) dan adaptor RPC. Jika seluruh situs telah memanggil [init(url) dari api](https://webc.site/zh/ui/api), cukup inisialisasi manajemen akun dan pilih metode login; tidak perlu mengikat ulang pop-up.

## Integrasi terpisah

```js
import { init as initRpc } from './ui/hix/_.js'
import { init as initAuth, setEmail } from './ui/Auth/_.js'
import authHix from './ui/Auth.hix/default.js'

const offRpc = initRpc('https://api.example.com'),
  offAccounts = initAuth(accountLi, switchAccount, signout, signoutAll, forget),
  offEmail = setEmail(loginEmail),
  offDialog = authHix()
```

## Nilai balasan dari antarmuka akun

Adaptor secara langsung menggunakan [antarmuka akun Auth](https://webc.site/zh/ui/Auth). Saat mengintegrasikan RPC yang dihasilkan, berikut hasil setelah setiap fungsi berhasil.

- `accountLi()` mengembalikan larik berisi `[uid, name, state, method, account?, avatar?]`; daftar kosong mengembalikan `[]`. Untuk akun pihak ketiga, `method` adalah ID platform, dan nama platform diterjemahkan oleh front-end. `avatar` opsional adalah alamat foto profil.
- `loginEmail(email, password)` dan `switchAccount(uid)` mengembalikan `[uid, name]`. Login dengan kata sandi ponsel, SMS, dan pihak ketiga juga menggunakan format ini.
- `signout(uid)`, `signoutAll()`, dan `forget(uid)` mengembalikan `ACCEPTED` (1). Jika operasi ditolak, yang dikembalikan adalah `REJECTED` (0); jika akun belum terdaftar saat login, yang dikembalikan adalah `NOT_REGISTERED` (-1). Pengecualian pada permintaan langsung dilempar.

## Pop-up login dan permintaan asli

- `authHix()` mengikat `authDialog` ke RPC. Saat membuat pop-up kustom, panggil `init(dialog)`; kedua cara tersebut mengembalikan fungsi deregistrasi.
- `dialog()` mengembalikan `[result, close]`. Saat login berhasil, `await result` menghasilkan `[uid, name]`; saat ditutup, hasilnya `false`. `close()` hanya menutup antarmuka, sedangkan login yang sudah dikirim tetap dieksekusi.
- Saat menerima `NeedSignin`, permintaan yang berjalan secara bersamaan berbagi satu pop-up. Setiap permintaan tetap gagal dengan status aslinya; setelah login berhasil, lapisan bisnis yang menentukan apakah akan mencoba lagi. Jika manajemen akun belum diinisialisasi, pop-up tidak akan muncul.
- Saat beralih situs, panggil `offDialog()` untuk menutup pop-up dan membatalkan pengikatan, lalu panggil `offEmail()`, `offAccounts()`, dan `offRpc()` untuk melepaskan konfigurasi lainnya.
