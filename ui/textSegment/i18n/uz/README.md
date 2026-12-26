# Matnni soʻz va grafemalar boʻyicha boʻlishdirish

Tartiblash va harfma-harf animatsiyasi bir xil boʻlishdirish qoidalaridan foydalanadi va asl matndagi boʻsh joylarni, ishoralarni hamda ularning oʻrnini saqlab qoladi. Birikma yozuv soʻz boʻyicha koʻrsatishga mos, kombinatsiyalangan fonetik belgilar va emojilarni esa grafema boʻyicha koʻrsatishga mos.

```js
import { word, grapheme } from '../textSegment/_.js'

const parts = word(text, lang)
const glyphs = grapheme(text, lang)
```

Ikkala funksiya ham asl matn va ixtiyoriy til belgisini qabul qilib, iteratsiya qilish mumkin boʻlgan boʻlishdirish natijasini qaytaradi. Har bir boʻlakdagi `segment` — asl matn parchasi, `index` — boshlangʻich pozitsiya. `index + segment.length` orqali tugash pozitsiyasini topish mumkin, bu qiymat matn tuzilmasining `Range` ga toʻgʻridan-toʻgʻri uzatiladi. Soʻz boʻyicha boʻlishdirishda `isWordLike` ni oʻqib, bu soʻzgaga oʻxshashmi emasmi aniqlash mumkin.

Boʻsh qator nol boʻlak beradi. Til belgisi boʻsh yoki nogʻir boʻlsa, ishlash muhitining dastlabki tili ishlatiladi. Muhitda `Intl.Segmenter` mavjud boʻlmasa, `undefined` qaytariladi va zaxira xatti-harakatni chaqiruvchi tomon hal qiladi. Masalan, shrift oʻlchamini moslash kod punktlari boʻyicha qatorlarni boʻlishadi, soʻzma-soʻz animatsiya boʻsh joylar boʻyicha boʻlishadi — birikma yozuvni buzib tashlashning oldini oladi.

Har bir donalik darajasida faqat eng soʻnggi til tokenlashchisi qayta ishlatiladi. Tilni almashtirish allaqachon qaytarilgan natijalarni oʻzgartirmaydi. Komponent asl matnni saqlamaydi, shu sababli tozalash kerak emas.
