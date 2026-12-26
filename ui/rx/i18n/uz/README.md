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

- `hook(replay = false)` `[on, emit]` qaytaradi. Bir xil callback takroran obuna qilinsa, u faqat bir marta ro‘yxatga olinadi. `replay` yoqilgach, yangi obunachilar eng so‘nggi ishga tushirilgan parametrlarni darhol oladi
- `val(init)`：Responsiv qiymat yaratadi va `[get, set, sub]` ni qaytaradi; qiymat oʻzgarmaganda `Object.is` orqali bildirishnomani avtomatik oʻtkazib yuboradi
- `calc(dep_li, fn)`：Bogʻliq signal roʻyxatiga asosan hosil qiymatni hisoblaydi, `[get, unmount, sub]` ni qaytaradi
- `bind(src, fn)`：Qaytarilgan funksiyani darhol bir marta bajaradi va oʻzgarishlarga obuna boʻladi; obunani bekor qilish funksiyasini qaytaradi

## Ixtiyoriy callbacklarni ro‘yxatga olish va bekor qilish

`setter(apply)` — bir variant yoki birgalikda almashtiriladigan callbacklar to‘plami uchun ro‘yxatga olish funksiyasini yaratadi, masalan, `let onError` va `const setOnError = setter((fn) => (onError = fn))`. `setOnError(fn)` ni chaqirish shu ro‘yxatga olish uchun bekor qilish funksiyasini qaytaradi. Bir xil funksiya takroran sozlanganda, eski bekor qilish funksiyasi ham yangi ro‘yxatga olingan funksiya bilan almashtiriladi. `setOnError(null)` callbackni tozalaydi. Ko‘p parametrli ro‘yxatga olishda `apply` barcha parametrlarni asl ketma-ketlikda qabul qiladi, bekor qilishda esa butun to‘plam tozalanadi.

## Bir marta chaqirish uchun variantlar

`optionsNew(define, defaults)` har bir chaqirish uchun alohida variantlar to‘plamini yaratadi. `define(update)` nomlangan sozlash usullari to‘plamini qaytaradi, `update` esa joriy instansni yangilab uni qaytaradi. Ishlatish usuli [Markdown renderlash](https://webc.site/zh/ui/markdown) bo‘limlarida ko‘rsatilgan.

## Belgilar o‘rtasida xabar yuborish

```js
import { bc } from './ui/rx/_.js'

const [post, on, close] = bc('my-app:updates')
const un = on((data) => console.log(data))
post(1)
un()
close()
```

`bc(name)` brauzerning asl `BroadcastChannel` texnologiyasidan foydalanadi. `post(data)` bir xil manba va nomdagi kanalning boshqa instanslariga xabar yuboradi. Ushbu instans o‘zi yuborgan xabarlarni qabul qilmaydi. `on(fn)` bog‘lanishni uzish funksiyasini qaytaradi, `close()` esa kanalni yopadi.
