# Uchinchi tomon avtorizatsiya orqali kirish plagini

[Auth](../Auth/) uchun mo‘ljallangan mustaqil uchinchi tomon akkaunt orqali kirish plagini; ehtiyojga ko‘ra avtorizatsiya qaytish funksiyalari va platformalar ro‘yxatini kiritadi hamda kirish formasini ochishda [DropBar](../DropBar/) ni dinamik ravishda yuklaydi.

## Ishlatish usuli

```js
import { use } from './ui/user/_.js'
import authOauth from './ui/AuthOauth/_.js'
import PROVIDER_LI from './ui/AuthOauth/provider_li.js'

const off = use(authOauth(authorize, PROVIDER_LI))
```

- Parametrlar o‘rni bo‘yicha uzatiladi: `(authorize, provider_li)`.
- Har bir element formati: `[ko‘rsatiladigan nom, CSS sinfi, platforma raqamiy IDsi]`; ID `1` dan `8` gacha qiymatlardan farq qilishi kerak.
- `provider_li.js` to‘qqizta ko‘p ishlatiladigan platforma va ularga mos ikonka uslublarini o‘z ichiga oladi; o‘z platformangizni yaratishda bu faylni import qilmasangiz ham bo‘ladi.
