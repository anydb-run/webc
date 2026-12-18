# Minimal responsiv qiymat konteyneri va hosil obunalari

Noldan bogʻliqliksiz sof funksional responsiv signal konteyneri; holat konteyneri, hosil hisoblash va nooʻya taʼirlarni bogʻlashni taqdim etadi.

## Ishlatish misoli

```js
import { bind, calc, val } from './ui/rx/_.js'

const count = val(1),
  doubled = calc([count], (n) => n * 2),
  un = bind(doubled, (v) => console.log(v))
count[1](2)
un()
```

## Eksport interfeyslari

- `hook(replay = false)`：`Set` asosida yaratilgan modulyar obuna magistrali `[on, emit]` ni hosil qiladi; `replay` yoqilganda, keyingi obunachilar eng so‘nggi ishga tushirilgan parametrlarni darhol oladi
- `val(init)`：Responsiv qiymat yaratadi va `[get, set, sub]` ni qaytaradi; qiymat oʻzgarmaganda `Object.is` orqali bildirishnomani avtomatik oʻtkazib yuboradi
- `calc(dep_li, fn)`：Bogʻliq signal roʻyxatiga asosan hosil qiymatni hisoblaydi, `[get, unmount, sub]` ni qaytaradi
- `bind(src, fn)`：Qaytarilgan funksiyani darhol bir marta bajaradi va oʻzgarishlarga obuna boʻladi; obunani bekor qilish funksiyasini qaytaradi
