# Hisob sozlamalarini talabga ko‘ra birlashtirish

`init(load)` bilan sozlamalar sahifasini yarating va maydonlarni ko‘rsatish tartibida `push` qiling. Har bir nusxa alohida sozlanadi; qo‘shilmagan maydonlar ko‘rinmaydi. Minimal sozlama uchun bitta maydon yetarli.

```js
const settings = init(load).push(nameField(rename))
```

Sozlamalar sahifasi ochilganda avval `Load` ko‘rsatiladi, ma’lumotlar tayyor bo‘lgach umumiy ko‘rinish chiqadi. Kontaktlar ro‘yxati ochilgandagina menyu va o‘chirishni tasdiqlash oynasi yuklanadi; yuklanish paytida `Load` ko‘rsatiladi. Tahrirlash sahifasiga kirgandagina tegishli telefon raqami kiritish, tasdiqlash kodi, parol yoki rasmni kesish komponentlari yuklanadi. Kutish vaqtida orqaga qaytish mumkin, kechikkan natijalar joriy sahifani bosib ketmaydi.

Demodagi «mavjud avatar» tugmasi yuklash va kesish kirishlarini solishtirish uchun ishlatiladi. O‘chirib qayta yoqilsa, oxirgi saqlangan avatar tiklanadi. Tugma faqat demoga ta’sir qiladi; ulanishda ko‘rsatish holati ma’lumotlardagi avatar manzili bilan belgilanadi.

## Maydonlarni birlashtirish

`push(...field_li)` bir xil o‘rnatish funksiyasini qaytaradi va zanjirli chaqirishni qo‘llab-quvvatlaydi. Sahifa ochiq bo‘lganda maydonlar qo‘shiladi; mavjud kiritmalar va tasdiqlash kodi sanoq taymeri saqlanib qoladi.

```js
const settings = init(load)
  .push(avatarField(upload), nameField(rename))
  .push(emailField(sendEmail, saveEmail, primaryEmail, removeEmail))
  .push(phoneField(sendPhone, savePhone, primaryPhone, removePhone))
  .push(passwordField(changePassword))

const off = initAuth(accountLi, switchAccount, signout, signoutAll, forget, settings)
```

`initAuth` — [Auth](https://webc.site/zh/ui/Auth) ning `init`i. To‘g‘ridan-to‘g‘ri `const unmount = settings(dom, uid, onSaved, onBack)` ni ham chaqirish mumkin. `onBack` uzatilganda bosh sahifada orqaga qaytish tugmasi ko‘rsatiladi. Saqlash muvaffaqiyatli bo‘lgach, tashqi tomonga hisoblar ro‘yxatini yangilash haqida xabar berish uchun ixtiyoriy `onSaved` chaqiriladi. Sahifadan chiqishda `unmount()` chaqiriladi.

## Tahrirlash usuli

- Avatar bo'lmaganda «Avatar» ko'rsatiladi, matn yoki qalamni bosish orqali to'g'ridan-to'g'ri rasm tanlanadi. Avatar mavjud bo'lsa, rasm yoki qalamni bosib [ImgCrop](https://webc.site/zh/ui/ImgCrop) ga o'tiladi, u yerda qayta kesish yoki rasmni almashtirish mumkin. Saqlangandan keyingina avatar yangilanadi.
- Foydalanuvchi nomi [InlineEdit](https://webc.site/zh/ui/InlineEdit) yordamida joyida tahrirlanadi. Enter saqlaydi, Esc bekor qiladi.
- Parol va aloqa ma'lumotlari alohida sahifada tahrirlanadi. Qaytishda saqlanmagan tarkib bekor qilinadi. Sozlamalar bosh sahifasida faqat asosiy elektron pochta va asosiy telefon raqami ko'rsatiladi.

## Ma'lumotlarni o'qish

`load(uid, signal)` `[foydalanuvchi nomi, elektron pochta ro'yxati, telefon raqamlari ro'yxati, avatar manzili, parol o'rnatilganligi]` ni qaytaradi. Har bir aloqa ma'lumoti `[qiymat, asosiy ekanligi]` ko'rinishida. Har bir aloqa turi uchun bittadan asosiy element bo'ladi, bo'sh ro'yxat `[]`, avatar bo'lmasa bo'sh satr. Parolni qaytarmang.

```js
const profile = [
  'Mira',
  [['mira@example.com', true], ['work@example.com', false]],
  [['+8613900000000', true]],
  '/avatar/mira.webp',
  true
]
```

`uid` — sozlamalar ochilgan qatordagi foydalanuvchi ID si bo'lib, joriy hisobdan farq qilishi mumkin. Server ushbu ID bo'yicha kirish holati va amal ruxsatlarini tekshirishi kerak. Yuklash muvaffaqiyatsiz bo'lsa, qayta urinish mumkin; sozlamalar sahifasidan chiqilganda yuklash bekor qilinadi va kechikkan natijalar e'tiborsiz qoldiriladi.

## Ma'lumotlarni saqlash

Callback to'g'ridan-to'g'ri natija qaytarishi yoki Promise qaytarishi mumkin. Yuklash va tasdiqlash kodini yuborishdan tashqari, saqlash muvaffaqiyatli bo'lsa `1`, rad etilsa `0` qaytaradi, so'rovdagi istisno esa to'g'ridan-to'g'ri tashlanadi. Muvaffaqiyatsizlikda kiritilgan ma'lumotlar saqlanadi. Saqlash davomida takroran yuborish taqiqlanadi. Qaytish yoki modal oynani yopishdan keyin allaqachon yuborilgan amallar bajarilishda davom etadi va muvaffaqiyatli bo'lgach, tashqariga yangilanish haqida xabar beriladi.

- `rename(uid, name)` bosh va oxiridagi bo'sh joylarni olib tashlagan foydalanuvchi nomini saqlaydi; bu hisoblar ro'yxatidagi ko'rsatiladigan nomga mos keladi.
- `upload(uid, file)` kesilgan 512 × 512 PNG faylini qabul qiladi. Muvaffaqiyatli bo'lsa ko'rsatish mumkin bo'lgan avatar manzilini, muvaffaqiyatsiz bo'lsa bo'sh satrni qaytaradi. Avatar ko'rinishini `avatarField(upload, renderAvatar)` orqali moslashtirish mumkin; `renderAvatar(dom, url)` o'rnatishdan chiqarish funksiyasini qaytaradi. Avatar manzili canvas tomonidan o'qila olinishi kerak. Agar ko'rsatiladigan qiymat resurs identifikatori bo'lsa, uchinchi parametr sifatida `source(value, container)` ni uzatish mumkin; u o'qilishi mumkin bo'lgan rasm manzilini qaytaradi.
- `avatarField(upload, renderAvatar, source, min_size)` ning to'rtinchi parametri asl rasmdagi kesishning eng kichik tomon uzunligini belgilashi mumkin. Standart bo'yicha 2 barobar ko'rsatish uchun 256 piksel saqlanadi. Standart renderdan foydalanilganda `avatarField(upload, undefined, undefined, 320)` ko'rinishida yozish mumkin. Rasm dekodlanmasa yoki o'lchami yetarli bo'lmasa, saqlab bo'lmaydi.
- `changePassword(uid, current, next)` parolni o'zgartiradi. Parolni birinchi marta o'rnatishda `current` bo'sh satr bo'ladi. Interfeys yangi parolning ikki marta kiritilishini solishtiradi, server esa joriy parol va yangi parolni tekshiradi.

## Bir nechta elektron pochta va telefon raqamlari

Ikkala aloqa turi ham bitta umumiy amallar to'plamidan foydalanadi. Birinchi marta qalam ikonkasi ustiga bosilganda yangi yozuv to'g'ridan-to'g'ri qo'shiladi. Yozuvlar mavjud bo'lsa, qalamga bosilganda boshqaruv ro'yxati ochiladi; pastki plus tugmasi orqali qo'shimcha yozuvlar qo'shish mumkin. Har bir yozuvni tahrirlash mumkin. Boshqa yozuvlar uchun menyu orqali asosiy deb belgilash yoki o'chirishni tasdiqlash mumkin. Asosiy yozuvni o'chirish uchun avval boshqasini asosiy deb belgilang.

- `send(uid, value, signal)` yangi pochta manzili yoki telefon raqamiga tasdiq kodi yuboradi va qayta yuborish uchun kutilish vaqtini (soniyalarda) qaytaradi. Yuborish muvaffaqiyatsiz bo'lsa, istisno tashlanadi. Tahrirlash bekor qilinganda yuborish to'xtatiladi. Telefon raqami xalqaro kodni o'z ichiga oladi, masalan, `+8613900000000`.
- `save(uid, previous, value, code)` aloqa ma’lumotlarini tekshirib, qo‘shadi yoki almashtiradi. Qo‘shishda `previous` bo‘sh satr bo‘ladi, birinchi element avtomatik ravishda asosiy elementga aylanadi. Almashtirishda avvalgi asosiy holat saqlanib qoladi.
- `primary(uid, value)` belgilangan qiymani ushbu turdagi yagona asosiy elementga aylantiradi. Avvalgi asosiy element oddiy element sifatida saqlanib qoladi.
- `remove(uid, value)` asosiy boʻlmagan elementlarni olib tashlaydi.

## Kengaytirish

`settings.push(customField)` maxsus komponent qo'shadi. `customField(dom, uid, profile, onSaved, open)` montaj tuguni, foydalanuvchi ID, joriy profil, yangilash callbacki va bo'lim sahifasini ochish funksiyasini qabul qiladi. Komponent [EditRow](https://webc.site/zh/ui/EditRow) bilan birlashtirilishi mumkin; saqlash muvaffaqiyatli bo'lganda `onSaved?.()` chaqiriladi, o'z kuzatuvlari va resurslarini bo'shatish uchun unmount funksiyasini qaytaradi.

`open(view)` chaqirib bo'lim sahifasiga kiriladi. `view(body, setTitle, back)` `body` ichiga kontent montajlaydi, `setTitle(text)` chaqirilib sarlavhani yangilaydi va unmount funksiyasini qaytaradi. Saqlash muvaffaqiyatli bo'lsa yoki bekor qilinsa, `back()` chaqiriladi. Ko'p qavatli sahifalarda `open(view, previous)` orqali oldingi sahifa qanday qayta tiklanishini belgilash mumkin; kiritilmagan bo'lsa, sozlamalar bosh sahifasiga qaytadi.
