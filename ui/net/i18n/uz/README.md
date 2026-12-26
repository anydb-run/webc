# So‘rov sozlamalari

Faqat HTTP so‘rovlarini yuborish uchun `webc add net` ni ishga tushiring va `init(url)` yordamida sayt sozlamalarini belgilang.

```js
import { init, setOnError } from './ui/net/_.js'
import { toastErr } from './ui/Toast/_.js'

const unset = init('https://api.example.com/v1'),
  offError = setOnError((label, err) => toastErr(label + ' ' + err))
```

- `init(url)` faqat to‘liq HTTP yoki HTTPS URL satrini qabul qiladi. Har bir so‘rovda faqat bitta `/` bilan boshlanadigan yo‘l yuboriladi, masalan, `apiUrl('/user')`. URL sozlanmagan bo‘lsa, chaqiruv xatoga olib keladi.
- `setFetch(fn)` foydalanuvchi uzatish funksiyasini — `(url, init) => Promise<Response>` — kiritadi. `langFetch` yuborishdan oldin til boshqasini qo‘shadi.
- `setOnError(fn)` ning qaytarish funksiyasi HTTP so‘rov manzilini hamda holat kodini yoki xato obyektini qabul qiladi. Qaytish qiymati shart emas. So‘rov faol ravishda to‘xtatilsa, xato bo‘yicha qaytarish funksiyasi ishga tushmaydi.

## HTTP interfeyslari qaytaradigan qiymatlar

`apiUrl(path)` yorliq qo‘shilgan to‘liq URL satrini qaytaradi. Quyidagi so‘rov funksiyalarining barchasi `(path, init?)` ni qabul qiladi va standart ravishda identifikator ma’lumotlari hamda joriy til boshqasini yuboradi. Natijani `await` yordamida o‘qing.

- `fReq` asl `Response` obyekti qaytaradi; undan javob boshqalari yoki oqimini o‘qish mumkin.
- `fTxt` asosiy matn satrini qaytaradi; matn bo‘sh bo‘lsa, bo‘sh satr qaytariladi.
- `fJson` tahlil qilingan JSON qiymatini qaytaradi; matn bo‘sh bo‘lsa, `undefined` qaytariladi, format xatosi yuz bersa esa tahlil xatosi yuzaga keladi.
- `fBin` `Uint8Array` ni qaytaradi; u tasdiqlash kodi kabi ikkilik ma’lumotlarni o‘qish uchun mos keladi.
- `fRaw` `[status, bytes]` ni qaytaradi: ular mos ravishda sonli holat kodi va `Uint8Array` bo‘ladi. U umumiy HTTP holat tekshiruvi va xato bo‘yicha qaytarish funksiyasini o‘tkazib yuboradi; tarmoq xatosi yuz bersa, xato bevosita yuzaga keladi.

Oldingi to‘rtta funksiya `fReq` ning xatolarni qayta ishlash mexanizmidan foydalanadi. Tarmoq so‘rovi muvaffaqiyatsiz bo‘lsa, asl xato yuzaga keladi. HTTP holati 2xx, 0, 301 yoki 304 bo‘lsa, javob qaytariladi; boshqa holatlarda xato bo‘yicha qaytarish funksiyasi ishga tushadi va asl `Response` obyekti yuzaga keladi.
