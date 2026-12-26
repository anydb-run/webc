# scan — belgilar skanerlash va ularni qochirish

Markdown va matematik formulalarni tahlil qiluvchilari uchun umumiy sof JS vositasi. Zarur bo‘lganda import qiling; tahlil qiluvchi, uslub yoki shriftlarni yuklamaydi.

```js
import { isDigit, scanWhile, pairEnd, LPAREN, RPAREN } from '@webc.site/ui/scan.js'

scanWhile('123px', 0, isDigit) // 3
pairEnd('(a(b)c)', 1, LPAREN, RPAREN) // 6
```

Indekslar JavaScript satridagi UTF-16 kod birliklari bo‘yicha hisoblanadi va ularni bevosita `slice` ga uzatish mumkin.

- `scanWhile(src, i, match)` `i` dan boshlab `match(belgi_kodi)` shartini qanoatlantirmaydigan birinchi pozitsiyani qaytaradi; skanerlash oxirigacha davom etganda satr uzunligini qaytaradi.
- `skipWs(src, i)` bo‘shliq va tab belgilarini o‘tkazib yuboradi. `runEnd(src, i, cc)` mos kelgan belgidan boshlab ketma-ket bir xil belgilar tugaydigan pozitsiyani qaytaradi.
- `pairEnd(src, start, left, right, skip, stop)` chap qavsning keyingi pozitsiyasidan boshlab unga mos keluvchi o‘ng qavs pozitsiyasini qaytaradi. Ichma-ich joylashuv va teskari chiziq bilan qochirishni qo‘llab-quvvatlaydi; o‘ng qavs yetishmasa, `-1` ni qaytaradi. Ixtiyoriy `skip(src, i, cc)` o‘tkazib yuboriladigan so‘nggi indeksni qaytaradi; `stop(cc)` eng tashqi darajada ishlarni erta tugatishga imkon beradi, ichma-ich joylashuvda ishga tushsa esa `-1` ni qaytaradi.
- `escHtml(text)` HTML matnidagi maxsus belgilarni qochiradi.
