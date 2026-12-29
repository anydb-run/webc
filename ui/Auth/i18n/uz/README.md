# Pluginlanadigan tizimga kirish va hisoblar tashqi qobig'i

`Auth` tizimga kirish, ro'yxatdan o'tish, parolni tiklash oynalari va ichki oqimlarni tashkil etishdan javobgar bo'lib, o'zida hech qanday aniq kanal, uchinchi tomon platformasi yoki hisoblar ro'yxati realizatsiyasini o'z ichiga olmaydi. Holat boshqaruvi, kengaytirish va protokol doimiylari sof skript moduli [user](../user/) da joylashgan, aniq imkoniyatlar `use(...)` orqali zarurat bo'yicha ro'yxatga olinadi:

- [AuthAccount](../AuthAccount/): ko'p hisoblar ro'yxati, almashtirish, chiqish va o'chirish
- [AuthMail](../AuthMail/): elektron po'hta va parol orqali tizimga kirish, ro'yxatdan o'tish va parolni tiklash
- [AuthSms](../AuthSms/): telefon va parol orqali tizimga kirish, SMS tasdiqlash kodi orqali tizimga kirish, ro'yxatdan o'tish va parolni tiklash
- [AuthOauth](../AuthOauth/): uchinchi tomon hisoblar orqali tizimga kirish

Ro'yxatga olinmagan yoki mos qadam ochilmagan holatlarda `InputPhone`, `DropBar`, `DropChoice`, `ManageList`, `Pop`, `Scroll`, `Avatar`, `TabLine`, `InputCode` va `BoxMd` yuklanmaydi, yuklash jarayonida bitta [Load](../Load/) ko'rsatiladi.

## Asosiy foydalanish

```js
import { init, onAuth, use } from './ui/user/_.js'
import { authOpen } from './ui/Auth/_.js'
import authAccount from './ui/AuthAccount/_.js'
import authMail from './ui/AuthMail/_.js'

init(accountLi, switchAccount, signout, signoutAll, forget, settings, agreementUrl)
use(
  authAccount(),
  authMail(loginEmail, sendEmail, resetEmail, signupEmail)
)
const off = onAuth((uid, rows) => {
  console.log(uid, rows)
})
```

- Faqat bitta tizimga kirish usuli faollashtirilganda (masalan, faqat `AuthMail` ro'yxatga olinganda), yuqorida `TabLine` almashuv paneli ko'rsatilmaydi.
- Ro'yxatdan o'tish yoki parolni tiklashda faqat bitta ishlatiladigan kanal bo'lsa, bosilgandan so'ng to'g'ridan-to'g'ri mos forma ochiladi, kanal tanlash sahifasi o'tkazib yuboriladi; ikkita yoki undan ko'p kanal bo'lsa dinamik tanlash sahifasi ko'rsatiladi; ishlatiladigan kanal bo'lmasa kirish nuqtasi yashiriladi.
- `AuthAccount` ro'yxatga olinmagan bo'lsa, ochilgandan keyin to'g'ridan-to'g'ri tizimga kirish formasiga o'tiladi, hisoblar ro'yxatiga qaytish tugmasi ko'rsatilmaydi.
- Mustaqil ajratilgan instans uchun `authBind()` ishlatiladi, `[init, onAuth, authRefresh, setBroadcast, Auth, authDialog, use]` qaytariladi.

## Demonsatirish va imkoniyatlar tugmalari

Demonsatirish sahifasida「Hisoblar boshqaruvi」「Elektron po'hta」「Telefon paroli」「SMS」「Uchinchi tomon orqali tizimga kirish」besh ta tugma mavjud bo'lib, ular orqali `use(...)` real vaqtda chaqirilib, ro'yxatga olingan qo'shimchalar almashtiriladi, bu navigatsiya paneli, ro'yxatdan o'tish/tiklash kanallari tanlash sahifasi va hisoblar ro'yxatidagi o'zgarishlarni tekshirish uchun xizmat qiladi.
