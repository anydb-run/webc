# RPC memerlukan kotak log masuk dibuka secara automatik apabila log masuk diperlukan

Jalankan `webc add Auth.hix` untuk memasang [Auth](https://webc.site/zh/ui/Auth) dan penyesuai RPC. Apabila [api init(url)](https://webc.site/zh/ui/api) telah dipanggil di seluruh tapak, anda hanya perlu memulakan pengurusan akaun dan memilih kaedah log masuk; tetingkap timbul untuk pemautan semula tidak diperlukan.

## Sambungan berasingan

```js
import { init as initRpc } from './ui/hix/_.js'
import { init as initAuth, setEmail } from './ui/Auth/_.js'
import authHix from './ui/Auth.hix/default.js'

const offRpc = initRpc('https://api.example.com'),
  offAccounts = initAuth(accountLi, switchAccount, signout, signoutAll, forget),
  offEmail = setEmail(loginEmail),
  offDialog = authHix()
```

## Nilai pulangan antara muka akaun

Penyesuai menggunakan [antara muka akaun Auth](https://webc.site/zh/ui/Auth) secara langsung. Apabila RPC yang dijana daripada sambungan digunakan, berikut ialah hasil bagi setiap fungsi selepas berjaya.

- `accountLi()` mengembalikan tatasusunan yang terdiri daripada `[uid, name, state, method, account?, avatar?]`; senarai kosong mengembalikan `[]`. Bagi akaun pihak ketiga, `method` ialah ID platform, manakala nama platform diterjemahkan oleh bahagian hadapan. `avatar` yang pilihan ialah alamat gambar profil.
- `loginEmail(email, password)` dan `switchAccount(uid)` mengembalikan `[uid, name]`. Log masuk menggunakan kata laluan telefon, SMS, dan akaun pihak ketiga juga menggunakan format ini.
- `signout(uid)`, `signoutAll()`, dan `forget(uid)` mengembalikan `ACCEPTED` (1). Operasi yang ditolak mengembalikan `REJECTED` (0), manakala akaun yang belum didaftarkan semasa log masuk mengembalikan `NOT_REGISTERED` (-1). Ralat permintaan akan dicetuskan secara terus.

## Tetingkap timbul log masuk dan permintaan asal

- `authHix()` mengikat `authDialog` kepada RPC. Apabila menyesuaikan tetingkap timbul, panggil `init(dialog)`; kedua-dua kaedah mengembalikan fungsi log keluar.
- `dialog()` mengembalikan `[result, close]`. Apabila log masuk berjaya, `await result` akan memberikan `[uid, name]`; apabila ditutup, ia memberikan `false`. `close()` hanya menutup antara muka; log masuk yang telah dihantar akan terus dilaksanakan.
- Apabila `NeedSignin` diterima, permintaan serentak akan berkongsi satu tetingkap timbul. Setiap permintaan masih akan gagal mengikut status asalnya; selepas log masuk berjaya, perniagaan akan memutuskan sama ada untuk mencuba semula. Tetingkap timbul tidak akan dipaparkan jika pengurusan akaun belum dimulakan.
- Apabila menukar tapak, panggil `offDialog()` untuk menutup tetingkap timbul dan membatalkan pemautan, kemudian panggil `offEmail()`, `offAccounts()`, dan `offRpc()` untuk melepaskan konfigurasi lain.
