# Status Login dan Pendaftaran Plugin

`user` adalah infrastruktur skrip murni tanpa antarmuka maupun gaya, yang melayani [Auth](../Auth/) dan berbagai komponen login plug-in ([AuthMail](../AuthMail/), [AuthSms](../AuthSms/), [AuthOauth](../AuthOauth/), [AuthAccount](../AuthAccount/)) untuk berbagi status akun, penyiaran lintas tab, dan konstanta protokol.

## Status Global dan Antarmuka Sesi

- `USER_ID`:
- `USER`: larik baris pengguna saat ini `[uid, name, state, via, account?, avatar?]`, bernilai `null` saat belum masuk
- `USER_LI`: cuplikan daftar akun lokal
- `init(accountLi, switchAccount, signout, signoutAll, forget, settings?, agreementUrl?)`: antarmuka backend untuk menautkan akun
- `onAuth(renderUser, showError?)`: berlangganan perubahan akun; pada langganan pertama langsung memicu kueri dan memutar ulang cuplikan terbaru
- `authRefresh()`: menyegarkan cuplikan akun saat ini dan memberitahu tab dengan origin yang sama
- `setBroadcast(name)`: mengaktifkan atau menonaktifkan notifikasi invalidasi lintas tab `BroadcastChannel`
- `use(...plugin_li)`: mendaftarkan atau mengganti plugin berdasarkan ID plugin, mengembalikan fungsi pembersihan yang hanya membatalkan pendaftaran itu sendiri
- `pluginLi()` / `onPlugin(fn)`: membaca atau berlangganan daftar plugin yang saat ini terdaftar
- `sessionNew(onState?)`: membuat sesi dan instans pendaftaran plugin yang terisolasi sepenuhnya, untuk digunakan dalam skenario demo dan multi-instans

## Konstanta protokol

Semua konstanta kode status, nomor mode, dan indeks larik diimpor secara terpusat dari `./ui/user/_.js`, menggunakan komunikasi tuple larik murni, tanpa antarmuka objek:

- Hasil dan status: `NOT_REGISTERED` (-1), `REJECTED` (0), `ACCEPTED` (1), `EXITED` (0), `SIGNIN` (1), `CURRENT` (2)
- Nomor mode dan plugin: `EMAIL` (1), `SIGNUP` (2), `RESET` (3), `SMS` (4), `PHONE` (5), `PROVIDER` (6), `MANAGE` (7), `ACCOUNT` (8)
- Tipe plugin: `PLUG_CHANNEL` (1), `PLUG_OAUTH` (2), `PLUG_ACCOUNT` (3)
- Indeks baris akun: `U_ID`, `U_NAME`, `U_STATE`, `U_VIA`, `U_ACCOUNT`, `U_AVATAR`
