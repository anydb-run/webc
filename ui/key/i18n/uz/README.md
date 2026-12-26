# Klaviatura orqali kiritish holatini aniqlash va kamsitilmaslik rejimida ishga tushirish

Tahrirlanadigan kiritish elementlarini aniqlash va Enter / Space klaviatura tugmalari orqali faollashtirishni bog‘lash imkonini beradi; maxsus tugmalar va global tezkor tugmalar uchun mo‘ljallangan.

## Ulashish jihatlar

Maxsus nazorat elementiga klaviatura orqali faollashtirishni ulash uchun `onKeyTap(el, fn)` yordamida Enter va bo‘shliq tugmalarini bog‘lang, uzilganda qaytarilgan uzish funksiyasini bajaring. Tabiiy tugmalar klaviatura orqali faollashtirish xatti-harakatiga allaqachon ega. Sahifa tezkor tugmalari uchun avval `isEditable(event.target)` yordamida matn kiritishni istisno qilish mumkin.

## Ishlatish misoli

```js
import { isEditable, onKeyTap } from './ui/key/_.js'

if (!isEditable(e.target)) openSearch()
const un = onKeyTap(btn_el, () => handleClick())
```

## Eksport qilinadigan interfeyslar

- `isEditable(el)`：element `INPUT`, `TEXTAREA`, `SELECT` yoki tahrirlanadigan hudud ekanligini aniqlaydi
- `onKeyTap(el, fn)`：nativ bo‘lmagan tugma elementlariga `Enter` va `Space` tugmalari orqali ishga tushirishni bog‘laydi hamda bog‘lanishni bekor qilish funksiyasini qaytaradi

## Ro‘yxatlar, tarmoqlar va yorliqlar

- `verticalStep(event)` yuqori tugma bosilganda `-1`, quyiri tugma bosilganda `1` qaytaradi.
- `horizontalStep(event, root?)` o‘qish yo‘nalishiga qarab chap va o‘ng tugmalarni qayta ishlaydi. Standart holatda hujjat yo‘nalishi qo‘llaniladi, konteyner o‘tkazilganda esa konteynerning amaldagi joylashuv yo‘nalishiga qarab belgilanadi.
- Ikkala funksiya faqat mos yo‘nalish tugmalarining standart xatti-harakatini to‘xtatadi. Boshqa tugmalar, kirish usuli orqali belgi tuzish paytidagi tugmalar va allaqachon qayta ishlangan voqealar uchun `0` qaytariladi.
- `cycleIndex(index, delta, size)` `1` yoki `-1` qadam bilan ro‘yxat boshi va oxirini aylantiradi. Tanlov bo‘lmaganda birinchi yoki oxirgi elementdan boshlanadi, bo‘sh ro‘yxat uchun `-1` qaytariladi.
