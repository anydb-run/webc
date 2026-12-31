# Tasdiqlash kodini kirish va qayta yuborish uchun teskari sanov

`webc add InputCode` ni ishga tushiring. Bitta komponent akkaunt va tasdiqlash kodi uchun ikkita kirish maydonini joylashtiradi, bir marta sozlashda ikki qator matn belgilanadi.

```js
const [[email, code], init, unmount] = InputCode(form, sendCode)
init('Elektron pochta', 'Tasdiqlash kodi', 'Iltimos, elektron pochtadagi tasdiqlash kodini kiriting')
code.required = true
```

- `InputCode(dom, sendCode, type = 'email')` standart holda elektron pochtadan foydalanadi, akkaunt majburiy. Format xatolik bo'lsa, akkaunt ostida ogohlantirish chiqariladi va yuborish to'xtatiladi. SMS shaklida `'tel'` qiymatini o'tkazib, keyin `init('Telefon raqami', 'Tasdiqlash kodi', 'Iltimos, SMSdagi tasdiqlash kodini kiriting')` ni chaqiring.
- `init(account_label, code_label, hint?)` ikki qator yorliqlarini va tasdiqlash kodi yordam matnini joyida yangilaydi. Yordam matni ko'rsatilmaganda eski yordam matni o'chiriladi. Til almashtirilganda kirish qiymatlari, fokus va teskari sanov saqlanib qoladi.
- `sendCode(account, signal)` boshidagi va oxiridagi bo'shliqlar tozalangan elektron pochta yoki telefon raqami ketma-ketligi hamda `AbortSignal` ni qabul qiladi. U bevosita kutish soniyalarini yoki `Promise<number>` ni qaytarishi mumkin. Namunada standart holda `60` qaytariladi, ya'ni 60 soniyadan keyin qayta yuborishga ruxsat etiladi. Rasmiy integratsiyada xizmat ko'rsatuvchi tomondan qaytarilgan soniyalar asos qilinadi.
- Faqat musbat sonlar teskari sanovni ishga tushiradi. `0` qaytarilishi yuborilmaganini bildiradi, xato tashlansa tugmada qayta urinish haqida xabar ko'rsatiladi. Yuborish davomida tugmada [Load](https://webc.site/zh/ui/Load) animatsiyasi, yuborish muvaffaqiyatli bo'lganda esa «Yuborildi» yozuvi va [halqasimon teskari sanov](https://webc.site/zh/ui/Countdown) ko'rsatiladi. Sichqoncha ustidan o'tkazganda, barmoq bilan bosganda yoki klaviatura yordamida fokuslanganda qayta yuborish haqidagi yordam matnini ko'rish mumkin. Yuborish va teskari sanov davomida qayta yuborish mumkin emas. Komponent olib tashlansa, yuborish so'rovi bekor qilinadi.
- Yuborish muvaffaqiyatli bo'lgandan keyin fokus tasdiqlash kodi kirish maydoniga o'tkaziladi. `code.value` ketma-ketlik bo'lib, boshidagi nollarni saqlaydi. Akkaunt almashtirilganda yoki yuborish muvaffaqiyatli bo'lganda eski tasdiqlash kodi va unga oid xato ogohlantirishlari birgalikda tozalanadi. Avvalgi akkauntga qaytilganda qolgan vaqt tiklanadi.
- `unmount()` ikki qatorni olib tashlaydi, so'rovni bekor qiladi hamda tasdiqlash kodini, taymerni va kuzatuvlarni tozalaydi.

## Shaklda allaqachon akkaunt kirish maydoni mavjud

Namunada `initSender` ushbu komponentdan eksport qilingan `init` funksiyasidir.

```js
const mount = initSender(sendCode),
  [code, init, unmount] = mount(form, account)
init('Tasdiqlash kodi', 'Iltimos, elektron pochtadagi tasdiqlash kodini kiriting')
```

`account` — shakl tomonidan boshqariladigan mavjud asl kirish maydoni. Bir xil `mount` dan qayta foydalanish orqali teskari sanovni shakllar o'rtasida saqlab qolish mumkin. SMS orqali kirish, ro'yxatdan o'tish va parolni qayta tiklash uchun alohida yuboruvchilar yaratiladi, ularning har biri mustaqil sanovni yuritadi.

[InputPhone](https://webc.site/zh/ui/InputPhone) bilan birlashtirilganda `mount(form, phone.input, phone.number)` ishlatiladi. Uchinchi, ixtiyoriy parametr — akkaunt ketma-ketligini o'qiydigan funksiya; yuborish, akkaunt o'zgarganini aniqlash va teskari sanovda uning qaytargan to'liq raqamidan foydalaniladi.
