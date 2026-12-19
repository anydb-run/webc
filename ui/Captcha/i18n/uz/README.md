# Oqimli yorug'likda bosib tanlash CAPTCHA

Yuqoridagi ko'rsatmalarda ko'rsatilgan ketma-ketlikda oqimlanayotgan yulduz tumanida uchta shaklga o'z navbatida bosing. Belgilangan raqamga bosish shu va undan keyingi bosishlarni bekor qiladi, yangilash tugmasiga bosish esa yangi savolga o'tadi.

Komponentni o'rnatish uchun `webc add Captcha` buyrug'ini ishga tushiring; savollar va tekshiruv natijalari callback orqali taqdim etiladi. [hix](https://crates.io/crates/hix) backend dan foydalanilganda to'g'ridan-to'g'ri `webc add Captcha.hix`ni ishga tushiring, [CAPTCHA integratsiyasi](https://webc.site/zh/ui/Captcha.hix)ga qarang.

## Standart integratsiya

[api](https://webc.site/zh/ui/api) orqali butun sayt so'rovlarini tashkilagach, `Captcha.hix/default.js` savolni avtomatik oladi, [Box](https://webc.site/zh/ui/Box) ni ochadi va javob bilan asl so'rovni qayta urinish qildiradi. Sayt sahifasida modal oyna yaratish yoki yuborish funksiyasini ro'yxatga olish shart emas.

## Mustaqil integratsiya

Savol olish va yuborish ikkalasi ham majburiy amallardir; har tekshiruv mustaqil tashkil etiladi.

```js
import { init } from './ui/Captcha/_.js'

const [mount, open] = init(load, submit),
  passed = await open()
```

## Savol olish va tekshiruvning qaytariladigan qiymatlari

Ikkala callback ham to'g'ridan-to'g'ri massiv yoki asinxron ravishda shu massivni qaytara oladi. Doimiy qiymatlar `./ui/Captcha/_.js` dan import qilinadi.

- `load(signal)` bir savolni `[seed, round_li, width, height]` shaklida qaytaradi. `seed` — yuborilganda o'zgarishsiz qaytariladigan savol identifikatori; eni va balandligi asl rasm piksellarida ifodalanadi.
- `round_li` da har bor `[kind, hint_li, image]` shaklida bo'ladi. Bosib tanlash savollari uchun `kind` qiymati `KIND_ICON` (raqam 1). `hint_li` bosish tartibida joylashtirilgan SVG Bloblardan iborat; bosishlar soni `hint_li.length` ga teng. `image` — animatsiyali WebP Blob.
- `submit(seed, click_li, signal)` har bor bo'yicha birlashtirilgan asl rasm koordinatalarini `[[x, y], ...]` qabul qiladi. Muvaffaqiyatli bo'lganda `[PASS]` qaytariladi. Xato javobda `[RETRY]` qaytarilganda komponent `load` ni qayta chaqiradi; `[RETRY, next]` qaytarilganda keyingi savol to'g'ridan-to'g'ri ko'rsatiladi. `next` `load` qaytariladigan formatga o'xshaydi.
- So'rovda xatolik yuzaga kelganda exception tashlanadi; hali joylashtirilgan komponent 3 soniya hisoblab o'tgach yangi savol olishga o'tadi. Ikkala callback ham `AbortSignal` qabul qiladi; ochirilganda joriy so'rov to'xtatiladi.

## Joylashtirish va modal oyna

- `mount(dom, onDone?, challenge?)` ochirish funksiyasini qaytaradi. Tekshiruvdan o'tgach `onDone()` chaqiriladi.
- `open(signal?, challenge?, dom?)` ulangan modal oynani ochadi; muvaffaqiyatdan keyin `true`, yopish yoki to'xtatishdan keyin `false` qaytaradi. Mavjud savol va belgilangan modal konteyner uzatish mumkin.
- Ichkaridan joylash uchun `const unmount = mount(dom, onDone)` dan foydalaning; sahifadan chiqishda `unmount()` ni chaqiring.
- Faqat ichkaridan joylash uchun default eksport `Captcha(dom, load, submit, onDone?, challenge?)` dan ham foydalanish mumkin; savol olish va yuborish funksiyalari shunday joy bo'yicha uzatiladi.
- Kodlari ochilgan `challenge` uzatilsa, birinchi savol olish bosqichi o'tkazib yuboriladi.

## Lokal demo

Demo saytning `/captcha/` katalogidan statik fayllarni yuklaydi va Web Worker ichida server bilan umumiy Rust kodini ishga tushiradi. Layout, zarra chizish, animatsiyali WebP kodlash va bosib tanlash tekshiruvi butunlay brauzerda amalga oshiriladi; biznes API ga ulanish talab qilinmaydi.

Ichkaridan joylashgan va modal oyna har biri o'z joriy savolini saqlaydi. Yangilash eski savolni almashtiradi, xato javob yoki muddati tugashi esa yangi savol hosil qiladi. Modal oynani yopish yoki komponentni ochirish mos Worker to'xtatiladi.

Demo yangilash uchun `captcha_verify` katalogida `./wasm.sh` va `bun tests/wasm.js` ni ishga tushiring, so'ng `npm/` dagi `captcha_verify.js` va `captcha_verify_bg.wasm` ni birga saytning `public/captcha/` ga nusxalang.

Ishga tushirilgan rejimda savollarni generatsiya qilish va javoblarni tekshirish server tomonida amalga oshiriladi; brauzer qabul qilingan animatsiyani to'g'ridan-to'g'ri ijro etadi. Komponent faqat savol rasmidagi maydon asosida asl rasm koordinatalarini hisoblaydi; masshtablash yoki qator almashtirish ko'rsatma panelni bosish joylariga kiritmaydi.
