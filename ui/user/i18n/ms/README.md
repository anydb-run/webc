# Status Log Masuk dan Pendaftaran Pemalam

`user` ialah infrastruktur skrip tulen tanpa antara muka dan tanpa gaya, yang digunakan oleh [Auth](../Auth/) dan pelbagai komponen log masuk boleh pasang ([AuthMail](../AuthMail/), [AuthSms](../AuthSms/), [AuthOauth](../AuthOauth/), [AuthAccount](../AuthAccount/)) untuk berkongsi status akaun, siar rentas tab dan pemalar protokol.

## Status Global dan Antara Muka Sesi

- `USER_ID`: ID pengguna yang sedang log masuk, bernilai `0` jika tidak log masuk
- `USER`: larik baris pengguna semasa `[uid, name, state, via, account?, avatar?]`, bernilai `null` jika tidak log masuk
- `USER_LI`: tangkapan senarai akaun tempatan
- `init(accountLi, switchAccount, signout, signoutAll, forget, settings?, agreementUrl?)`: mengikat antara muka bahagian belakang akaun
- `onAuth(renderUser, showError?)`: melanggan perubahan akaun; langganan pertama mencetuskan pertanyaan serta-merta dan memainkan semula tangkapan terkini
- `authRefresh()`: menyegarkan tangkapan akaun semasa dan memaklumkan tab sumber yang sama
- `setBroadcast(name)`: mengaktifkan atau menyahaktifkan pemberitahuan luput rentas tab melalui `BroadcastChannel`
- `use(...plugin_li)`: mendaftar atau menggantikan pemalam berdasarkan ID pemalam; mengembalikan fungsi pembersihan yang hanya membatalkan pendaftaran itu sendiri
- `pluginLi()` / `onPlugin(fn)`: membaca atau melanggan senarai pemalam yang telah didaftarkan
- `sessionNew(onState?)`: mencipta sesi dan contoh pendaftaran pemalam yang diasingkan sepenuhnya, untuk kegunaan demonstrasi dan senario berbilang contoh

## Pemalar Protokol

Semua pemalar kod status, nombor mod dan indeks larik diimport secara seragam daripada `./ui/user/_.js`, menggunakan komunikasi tupel larik tulen tanpa antara muka objek:

- Hasil dan status: `NOT_REGISTERED` (-1), `REJECTED` (0), `ACCEPTED` (1), `EXITED` (0), `SIGNIN` (1), `CURRENT` (2)
- Mod dan nombor pemalam: `EMAIL` (1), `SIGNUP` (2), `RESET` (3), `SMS` (4), `PHONE` (5), `PROVIDER` (6), `MANAGE` (7), `ACCOUNT` (8)
- Jenis pemalam: `PLUG_CHANNEL` (1), `PLUG_OAUTH` (2), `PLUG_ACCOUNT` (3)
- Indeks baris akaun: `U_ID`, `U_NAME`, `U_STATE`, `U_VIA`, `U_ACCOUNT`, `U_AVATAR`
