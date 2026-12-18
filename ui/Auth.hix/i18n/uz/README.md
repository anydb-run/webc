# RPC kirishni talab qilganda kirish oynasini avtomatik ochish

`webc add Auth.hix` buyrug‘ini ishga tushirib, [Auth](https://webc.site/zh/ui/Auth) va RPC adapterini o‘rnating. Butun sayt allaqachon [api’ning init(url)](https://webc.site/zh/ui/api) funksiyasini chaqirgan bo‘lsa, faqat akkaunt boshqaruvini ishga tushirish va kirish usulini tanlash kifoya; oynani qayta bog‘lash shart emas.

## Alohida ulash

```js
import { init as initRpc } from './ui/hix/_.js'
import { init as initAuth, setEmail } from './ui/Auth/_.js'
import authHix from './ui/Auth.hix/default.js'

const offRpc = initRpc('https://api.example.com'),
  offAccounts = initAuth(accountLi, switchAccount, signout, signoutAll, forget),
  offEmail = setEmail(loginEmail),
  offDialog = authHix()
```

## Akkaunt interfeysining qaytarish qiymatlari

Adapter to‘g‘ridan-to‘g‘ri [Auth’ning akkaunt interfeysidan](https://webc.site/zh/ui/Auth) foydalanadi. Ulash natijasida yaratilgan RPC’da quyidagilar har bir funksiya muvaffaqiyatli bajarilgandan keyingi natijalardir.

- `accountLi()` `[uid, name, state, method, account?, avatar?]` dan tashkil topgan massivni qaytaradi; bo‘sh ro‘yxat `[]` ni qaytaradi. Uchinchi tomon akkauntlarining `method` qiymati platforma ID’si bo‘lib, platforma nomi frontend tomonidan tarjima qilinadi. Ixtiyoriy `avatar` — avatar manzili.
- `loginEmail(email, password)` va `switchAccount(uid)` `[uid, name]` ni qaytaradi. Telefon paroli, SMS va uchinchi tomon orqali kirish ham shu formatdan foydalanadi.
- `signout(uid)`, `signoutAll()` va `forget(uid)` `ACCEPTED` (1) ni qaytaradi. Amal rad etilsa `REJECTED` (0), kirish paytida akkaunt ro‘yxatdan o‘tmagan bo‘lsa `NOT_REGISTERED` (-1) qaytariladi. So‘rovda xatolik yuz bersa, xatolik bevosita tashlanadi.

## Kirish oynasi va dastlabki so‘rov

- `authHix()` `authDialog` ni RPC ga bog‘laydi. O‘z kirish oynangizni yaratishda `init(dialog)` ni chaqiring; ikkala usul ham bekor qilish funksiyasini qaytaradi.
- `dialog()` `[result, close]` ni qaytaradi. Kirish muvaffaqiyatli bo‘lsa, `await result` `[uid, name]` ni beradi; yopilganda `false` olinadi. `close()` faqat interfeysni yopadi, allaqachon yuborilgan kirish esa bajarilishda davom etadi.
- `NeedSignin` qabul qilinganda, bir vaqtda kelgan so‘rovlar bitta oynadan foydalanadi. Har bir so‘rov baribir dastlabki holatda muvaffaqiyatsiz tugaydi; kirish muvaffaqiyatli bo‘lgach, qayta urinish kerakmi-yo‘qmi — buni biznes logikasi hal qiladi. Akkaunt boshqaruvi ishga tushirilmagan bo‘lsa, oyna ochilmaydi.
- Sayt almashtirilganda `offDialog()` ni chaqirib oynani yopish va bog‘lanishni bekor qilish kerak, so‘ng boshqa sozlamalarni bo‘shatish uchun `offEmail()`, `offAccounts()` va `offRpc()` ni chaqiring.
