# So‘rov sozlamalari

`webc add net` buyrug'ini ishga tushirib komponentni o'rnating, `init(url)` yordamida sayt so'rov manzilini sozlang.

```js
import { init, setOnError } from './ui/net/_.js'
import { toastErr } from './ui/Toast/_.js'

const unset = init('https://api.example.com/v1'),
  offError = setOnError((label, err) => toastErr(label + ' ' + err))
```

- `init(url)` to'liq HTTP yoki HTTPS manzil satrini qabul qiladi. So'rov yo'li bitta `/` belgisi bilan boshlanadi, masalan `apiUrl('/user')`. Manzil sozlanmagan bo'lsa, qo'ng'iri xatolik bilan tugaydi.
- `setFetch(fn)` transport funksiya `(url, init) => Promise<Response>` ni kiritadi. `langFetch` yuborishdan oldin til sarlavhasini to'ldiradi.
- `setOnError(fn)` callbacki so'rov manzili va holat kodi yoki xatolik obyekti qabul qiladi. Faol to'xtatish xatolik callbackini ishga tushirmaydi.
- Saytdan chiqishda `offError()` ni qo'ng'irib callbackni bekor qiling, `unset()` ni qo'ng'irib manzil bog'lanishini o'chiring.

## HTTP interfeyslari qaytaradigan qiymatlar

`apiUrl(path)` yorliq qo‘shilgan to‘liq URL satrini qaytaradi. Quyidagi so‘rov funksiyalarining barchasi `(path, init?)` ni qabul qiladi va standart ravishda identifikator ma’lumotlari hamda joriy til boshqasini yuboradi. Natijani `await` yordamida o‘qing.

- `fReq` asl `Response` obyekti qaytaradi; undan javob boshqalari yoki oqimini o‘qish mumkin.
- `fTxt` asosiy matn satrini qaytaradi; matn bo‘sh bo‘lsa, bo‘sh satr qaytariladi.
- `fJson` tahlil qilingan JSON qiymatini qaytaradi; matn bo‘sh bo‘lsa, `undefined` qaytariladi, format xatosi yuz bersa esa tahlil xatosi yuzaga keladi.
- `fBin` `Uint8Array` ni qaytaradi; u tasdiqlash kodi kabi ikkilik ma’lumotlarni o‘qish uchun mos keladi.
- `fRaw` `[status, bytes]` ni qaytaradi: ular mos ravishda sonli holat kodi va `Uint8Array` bo‘ladi. U umumiy HTTP holat tekshiruvi va xato bo‘yicha qaytarish funksiyasini o‘tkazib yuboradi; tarmoq xatosi yuz bersa, xato bevosita yuzaga keladi.

Oldingi to‘rtta funksiya `fReq` ning xatolarni qayta ishlash mexanizmidan foydalanadi. Tarmoq so‘rovi muvaffaqiyatsiz bo‘lsa, asl xato yuzaga keladi. HTTP holati 2xx, 0, 301 yoki 304 bo‘lsa, javob qaytariladi; boshqa holatlarda xato bo‘yicha qaytarish funksiyasi ishga tushadi va asl `Response` obyekti yuzaga keladi.
