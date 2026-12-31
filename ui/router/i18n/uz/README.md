# Kliyant tomonida marshrutlash va sahifa almashtirish

Marshrutni to'rtta majburiy funksiya orqali boshlang. Ixtiyoriy xatti-harakatlarni sozlagach, `mount(main)` ni chaqirib asosiy konteynerga bog'lang va saytdagi havolalarni to'sib qo'yishni boshlang.

```js
import { init } from './ui/router/_.js'

const router = init(routeParse, pageLoad, viewLoad, viewSwap)
  .setPrefetch(false)
  .setOnError((url, err) => console.error(url, err)),
  main = document.querySelector('main.SiteMain'),
  [go, curState, cacheClear, unmount] = router.mount(main)
```

## To'rtta majburiy funksiya

- `routeParse(pathname, hash)` quyidagilarni qaytaradi: `[lang, out, hash, canonicalPath?]` — mos ravishda til, sahifa identifikatori, ankor va kanonik yo'l.
- `pageLoad(lang, out, signal)` sahifa ma'lumotlarini oladi va `[RT_OK, page_li, side_li?]` ni qaytaradi. Sahifa topilmasa, `[RT_NOT_FOUND, page_li]`, tarmoq xatosi yuz bersa, `[RT_NET_ERR, err]` qaytariladi.
- `viewLoad(page_li, is_nf, signal)` ko'rish modulini yuklaydi; `is_nf` esa 404 sahifasi ekanini bildiradi.
- `viewSwap(main, view, page_li, side_li, route_li, is_nf)` ko'rishni joylashtiradi va ushbu sahifani bekor qilish funksiyasini qaytarishi mumkin.

## Ixtiyoriy xatti-harakatlar

- `setKeepScroll(['ui/index'])` sahifa identifikatori bo'yicha aylanish holatini eslab qolish kerak bo'lgan ro'yxatni belgilaydi. Sahifadan chiqilganda holat yo'l va so'rov parametrlari asosida saqlanadi; oddiy havola orqali qaytilganda esa ko'rish joylashtirilgach darhol tiklanadi. Ankorli havolalarda avvalo maqsadli joyga o'tiladi, brauzerning oldinga va ortga bosmalari esa chiqilgan paytdagi holatni tiklaydi.
- `setSkip(prefix_li)` tashlab o'tiladigan yo'l prefiksini belgilaydi. `setHashRoute(true)` oflayn ankor marshrutlashi uchun ishlatiladi. `setCache(false)` va `setPrefetch(false)` mos ravishda sahifa keshini hamda sokin holatda oldindan yuklashni o'chiradi.
- `setOnStart(fn)` so'rov yuborilishidan oldin `fn(url)` ni bajaradi; u yuklashni to'xtatishni bildiruvchi funksiyani qaytarishi mumkin. `setInitialCleanup(fn)` boshlang'ich sahifani bekor qilish mantiqini ta'minlaydi.
- `setOnSwap(fn)` ko'rish almashtirilishidan oldin `fn(page_li, side_li, route_li, is_nf, signal)` ni bajaradi. `setOnDone(fn)` tugagach, `fn(url, canonicalPath, hash, is_nf)` ni bajaradi. `setOnError(fn)` esa `fn(url, err)` ni qabul qiladi.

## Sahifa amallari

`go(url, force?)` navigatsiyani boshlaydi; `curState()` joriy holatni o'qiydi, `cacheClear()` esa keshni tozalaydi. Ilova tark etilganda `unmount()` ni chaqiring: u davom etayotgan so'rovlarni to'xtatadi, kuzatuvlarni olib tashlaydi va joriy sahifani bekor qiladi.
