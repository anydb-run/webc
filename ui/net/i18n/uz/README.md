# Umumiy tarmoq va interfeys sozlamalari

`@i18n.site/icode/hix/net.js` asosidagi yengil umumiy sozlamalar va so‘rovlar vositasi moduli, `globalThis.fetch` o‘zgartirilmaydi.

- `netConf(opt_li)`: `[kalit doimiysi, qiymat]` tupllar ro‘yxati orqali umumiy API prefiksi, uzatish qatlami, tasdiqlash kodi protsessori va xatolik qaytish funksiyasini sozlaydi
- `apiUrl(path)`: nisbiy yo‘lni umumiy `NET_API` (`CONF[NET_BASE]`) prefiksiga qo‘shadi, mutlaq manzilni o‘zgartirmay qaytaradi
- `fReq` / `fTxt` / `fJson` / `fBin`: standart ravishda autentifikatsiya ma‘lumotlarini olib boradi va joriy `@webc.site/i18n` tili uchun `accept-language` sarlavhasini avtomatik qo‘shadi; tarmoq yoki muvaffaqiyatsiz holatda `NET_ON_ERR` avtomatik ishga tushiriladi
- `fRaw(url, init)`: `apiUrl` ni qo‘shadi, autentifikatsiya ma‘lumotlari va `accept-language` ni olib borib `[status, Uint8Array]` ni qaytaradi; holat kodini mustaqil ajratib olishni talab qiladigan ikkilik interaktiv komponentlar uchun mo‘ljallangan
- `optPick(opt_li, key)`: `[[kalit, qiymat], ...]` ro‘yxatidan so‘ng yozilgan qiymat ustunlik qiladigan tartibda sozlama elementini o‘qiydi

## Sozlama elementlari doimiylari

- `NET_API`: asosiy API prefiksi, `set(NET_BASE, val)` orqali yoziladi
- `NET_FETCH`: maxsus uzatish funksiyasi `(url, init) => Promise<Response>`; `null` yuborilganda asl `fetch` tiklanadi
- `NET_ON_CAPTCHA`: `set(ON_CAPTCHA, fn)` orqali ro‘yxatga olinadigan tasdiqlash kodi protsessor funksiyasi
- `NET_ON_ERR`: umumiy xatolik qaytish funksiyasi `(url_label, err_or_status) => void`

```js
import {
  NET_API,
  NET_ON_CAPTCHA,
  NET_ON_ERR,
  netConf
} from './ui/net/_.js'
import { captchaSolve } from './ui/Captcha/_.js'
import { toastErr } from './ui/Toast/_.js'

// Umumiy interfeys prefiksi, tasdiqlash kodi oynasi va xatolik bildirishnomasini sozlash
netConf([
  [NET_API, 'https://api.example.com'],
  [NET_ON_CAPTCHA, captchaSolve],
  [NET_ON_ERR, (label, err) => toastErr(label + ' ' + err)]
])
```
