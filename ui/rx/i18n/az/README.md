# Minimal reaktiv qiymət konteyneri və törəmə abunəliklər

Heç bir asılılığı olmayan, sırf funksional reaktiv siqnal konteyneri; vəziyyət konteyneri, törəmə hesablamalar və yan təsir bağlaması təmin edir.

## İstifadə nümunələri

```js
import { bind, calc, val } from './ui/rx/_.js'

const count = val(1),
  doubled = calc([count], (n) => n * 2),
  un = bind(doubled, (v) => console.log(v))
count[1](2)
un()
```

## İxrac olunan interfeyslər

- `hook(replay = false)`：`Set` əsaslı modulyar abunə şinası `[on, emit]` yaradır; `replay` aktivləşdirildikdə, sonradan abunə olanlar ən son işə salınan parametrləri dərhal alırlar
- `val(init)`：reaktiv qiymət yaradır və `[get, set, sub]` qaytarır; qiymət dəyişmədikdə `Object.is` vasitəsilə bildiriş avtomatik keçirilir
- `calc(dep_li, fn)`：asılılıq siqnalları siyahısına əsasən törəmə hesablama qiyməti yaradır və `[get, unmount, sub]` qaytarır
- `bind(src, fn)`：callback-i dərhal bir dəfə icra edir və dəyişikliklərə abunə olur; abunədən çıxma funksiyasını qaytarır
