# Sayt ichida yangilanishsiz to‘sib qo‘yish va tashqi havolalarni yangi oynada ochish

Brauzer tomoniga mo‘ljallangan sof JS havolalarni tasniflash va bosishni to‘sib qo‘yish vositasi; bir xil manbadagi HTML havolalar routing yoki PJAX orqali yangilanishsiz boshqariladi, tashqi havolalar avtomatik ravishda yangi oynada ochiladi (faqat veb-versiya uchun).

## Foydalanish misoli

```js
import { linkBind } from './ui/link/_.js'

const un_link = linkBind(document, (url, same_doc, hash) => {
  if (same_doc) return
  pjaxGo(url)
})
```

## Eksport interfeyslari

- `selfLink(a, e, skip_li)`：bir xil manbadagi HTML havolasining standart o‘tishini to‘sib, `[url, same_doc, hash]` ni qaytaradi (tashqi havolalarda `target="_blank"` va `rel="noopener noreferrer"` avtomatik to‘ldirilib, `null` qaytariladi)
- `linkBind(root, onNav, skip_li)`：konteynerda `click` hodisasini proksi qiladi; qayta chaqiruv imzosi `(url, same_doc, hash, link)` bo‘lib, bekor qilish funksiyasini qaytaradi
- `DEFAULT_SKIP_LI`：sukut bo‘yicha o‘tkazib yuboriladigan statik resurs prefikslari ro‘yxati (`/static/`, `/ls/`, `/font/` va boshqalar)
