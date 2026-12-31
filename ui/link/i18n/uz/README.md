# Sayt ichida yangilanishsiz to‘sib qo‘yish va tashqi havolalarni yangi oynada ochish

Brauzer uchun sof JS havolalarni tasniflash va bosishni to'sish vositasi. Bir xil manbadagi HTML havolalari marshrut tomonidan boshqariladi, tashqi havolalar esa avtomatik ravishda yangi oynada ochiladi (faqat Web tomon uchun).

## Integratsiya asoslari

Konteynerda bir nechta dinamik havola bo'lsa, `linkBind(root, onNav)` faqat bir marta bog'lanadi. `onNav` maqsad manzili, bir sahifada yoki boshqa sahifada ekanligi, ankor va asl havolani qabul qiladi. [Marshrut](https://webc.site/zh/ui/router) tomonidan boshqarilayotgan sahifalarda qayta bog'lash talab qilinmaydi. Konteyner olib tashlanganda qaytarilgan uzish funksiyasini bajaring.

## Foydalanish misoli

```js
import { linkBind } from './ui/link/_.js'

const bindLinks = (root, navigate) =>
  linkBind(root, (url, same_doc, hash) => {
    if (same_doc) location.hash = hash
    else navigate(url)
  })
```

## Eksport interfeyslari

- `selfLink(a, e, skip_li?, local?)`: Bir xil manbadagi HTML havolasining standart o'tishini to'sib, `[url, same_doc, hash]` ni qaytaradi (tashqi havolalarga avtomatik ravishda `target="_blank"` va `rel="noopener noreferrer"` qo'shib, `null` qaytariladi)
- `linkBind(root, onNav, skip_li?, local?)`: Konteynerda `click` hodisasini proksi qiladi, qayta chaqiruv imzosi `(url, same_doc, hash, link)`, qaytariladigani olib tashlash funksiyasidir
- `DEFAULT_SKIP_LI`：sukut bo‘yicha o‘tkazib yuboriladigan statik resurs prefikslari ro‘yxati (`/static/`, `/ls/`, `/font/` va boshqalar)
- `local` standart holatda `false`. Mahalliy fayl ko'rishda `true` uzatilsa, bir xil protokoldagi ildiz yo'llar va ankor havolalarini to'sish mumkin.
