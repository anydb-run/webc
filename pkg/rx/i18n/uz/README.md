# @webc.site/rx

Funksional komponentlar uchun yengil reaktiv primitivlar kutubxonasi; klass instanslari oʻrniga massiv qaytarishga asoslangan.

Oʻzgaruvchan holat konteyneri `val`, koʻp manba hosila qiymat `calc` va yon ta'sir bogʻlashi `bind` ni taqdim etadi; butun paket faqat 30 qatordan iborat va tashqi bogʻliqliklarsiz.

## Ishlatish

Demo [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rx/examples/basic.js) dan:

```js
import { bind, calc, val } from '@webc.site/rx'

// Reaktiv qiymat [oʻqish funksiyasi, yozish funksiyasi, obuna funksiyasi] va hisoblangan hosila qiymatni yaratish
const [count, countSet, countSub] = val(1),
  [doubled, stopCalc, doubledSub] = calc(
    [[count, countSet, countSub]],
    (n) => n * 2
  ),
  unBind = bind([doubled, stopCalc, doubledSub], (v) =>
    console.log('doubled:', v)
  )

// Manba holatini yangilash; avtomatan hosila qayta hisoblash va bogʻlangan callbacklarni ishga tushiradi
countSet(3)

// Yon ta'sir bogʻlashlari va hosila kuzatuvlarni tozalash
unBind()
stopCalc()
```

## Interfeys

### val

`val(init)` holat konteynerini yaratadi va `[get, set, sub]` uchlikini qaytaradi:

- `get()`: joriy holat qiymatini oʻqish
- `set(next)`: `Object.is` orqali taqqoslab takrorlanishni olib tashlaydi; qiymat oʻzgarganda barcha obunachilarni xabarnoma qilib yangi qiymatni qaytaradi
- `sub(fn)`: oʻzgarish callbackini `fn(cur)` roʻyxatdan oʻtkazadi, obunani bekor qilish funksiyasini `() => boolean` qaytaradi

### calc

`calc(dep_li, fn)` bogʻliq manba massiviga asoslanib faqat oʻqiladigan reaktiv qiymatni hosil qiladi, `[get, stop, sub]` uchlikini qaytaradi:

- `dep_li`: bogʻliq holatlar roʻyxati, har bir element `[get, ..., sub]` formatdagi reaktiv manba
- `fn(...values)`: har bir bogʻliqning joriy qiymatini qabul qilib hosila natijani hisoblaydigan sof funksiya
- `stop()`: barcha yuqori oqim bogʻliqlariga boʻlgan obunani bir marta bekor qiladi, komponent unmount jarayonida chaqirilishi mumkin

### bind

`bind(src, fn)` darhol joriy qiymat bilan `fn(src[0]())` ni bir marta chaqiradi, soʻngra keyingi oʻzgarishlarga obuna boʻladi.

Obunani bekor qilish funksiyasini qaytaradi; komponent `unmount()` tozalash jarayoni bilan toʻgʻridan-toʻgʻri birlashtiriladi.
