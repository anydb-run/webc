# Kirish holati va plaginlarni ro‘yxatdan o‘tkazish

`user` — interfeysi va uslubi bo‘lmagan sof skript infratuzilmasi bo‘lib, [Auth](../Auth/) hamda ulanadigan kirish komponentlari ([AuthMail](../AuthMail/), [AuthSms](../AuthSms/), [AuthOauth](../AuthOauth/), [AuthAccount](../AuthAccount/)) uchun akkaunt holatini baham ko‘rish, veb-beruvchalar orqali xabar tarqatish va protokol doimiy qiymatlarini ta’minlaydi.

## Umumiy holat va sessiya interfeyslari

- `USER_ID`: hozirgi kirgan foydalanuvchi IDsi, kirilmagan bo‘lsa `0`
- `USER`: hozirgi foydalanuvchi satri massivi `[uid, name, state, via, account?, avatar?]`, kirilmagan bo‘lsa `null`
- `USER_LI`: mahalliy akkauntlar ro‘yxati snepshoti
- `init(accountLi, switchAccount, signout, signoutAll, forget, settings?, agreementUrl?)`: akkaunt orqa interfeysini bog‘lash
- `onAuth(renderUser, showError?)`: akkaunt o‘zgarishlariga obuna bo‘lish; ilk obunada darhol so‘rovni ishga tushirib, eng so‘nggi snepshotni qayta taqdim etadi
- `authRefresh()`: hozirgi akkaunt snepshotini yangilash va bir xil manbadagi veb-beruvchilarga xabar berish
- `setBroadcast(name)`: `BroadcastChannel` orqali veb-beruvchilar o‘rtasidagi yaroqsizlik bildirishnomasini yoqish yoki o‘chirish
- `use(...plugin_li)`: plagin IDsi bo‘yicha plaginni ro‘yxatdan o‘tkazish yoki almashtirish; o‘z ro‘yxatdan o‘tkazilishini faqat bekor qiluvchi tozalash funksiyasini qaytaradi
- `pluginLi()` / `onPlugin(fn)`: hozirgi ro‘yxatdan o‘tkazilgan plaginlar ro‘yxatini o‘qish yoki unga obuna bo‘lish
- `sessionNew(onState?)`: namoyish va ko‘p instansli senariylar uchun butunlay ajratilgan sessiya hamda plaginlarni ro‘yxatdan o‘tkazish nusxasini yaratish

## Protokol doimiy qiymatlari

Barcha holat kodlari, rejim raqamlari va massiv indekslari doimiy qiymatlari `./ui/user/_.js` dan olib kelinadi; obyektlar interfeysi o‘rniga sof massiv-tuple aloqasi qo‘llaniladi:

- Natijalar va holatlar: `NOT_REGISTERED` (-1), `REJECTED` (0), `ACCEPTED` (1), `EXITED` (0), `SIGNIN` (1), `CURRENT` (2)
- Rejimlar va plagin raqamlari: `EMAIL` (1), `SIGNUP` (2), `RESET` (3), `SMS` (4), `PHONE` (5), `PROVIDER` (6), `MANAGE` (7), `ACCOUNT` (8)
- Plugin turi: `PLUG_CHANNEL`（1）、`PLUG_OAUTH`（2）、`PLUG_ACCOUNT`（3）
- Hisob qator indekslari: `U_ID`、`U_NAME`、`U_STATE`、`U_VIA`、`U_ACCOUNT`、`U_AVATAR`
