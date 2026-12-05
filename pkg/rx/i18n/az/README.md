# @webc.site/rx

Funksional komponentlər üçün yüngül reaktiv primitivlər kitabxanası, sinif instansları əvəzinə massiv qaytarır.

Dəyişən vəziyyət konteyneri `val`, çoxmənbəli törəmə dəyər `calc` və yan təsir bağlaması `bind` təqdim edir; hamısı cəmi 30 sətirdir və heç bir xarici asılılığı yoxdur.

## İstifadə

nümunə [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rx/examples/basic.js) faylından götürülüb:

```js
import { bind, calc, val } from '@webc.site/rx'

// Reaktiv dəyər [oxu funksiyası, yaz funksiyası, abunə funksiyası] və törəmə hesablama dəyəri yaradın
const [count, countSet, countSub] = val(1),
  [doubled, stopCalc, doubledSub] = calc(
    [[count, countSet, countSub]],
    (n) => n * 2
  ),
  unBind = bind([doubled, stopCalc, doubledSub], (v) =>
    console.log('doubled:', v)
  )

// Mənbənin vəziyyətini yeniləyin, törəmə hesablamaları və bağlama geri çağırışlarını avtomatik işə salın
countSet(3)

// Təsir bağlamaları və törəmə dinləyicilər təmizlənir
unBind()
stopCalc()
```

## İnterfeys

### val

`val(init)` vəziyyət konteyneri yaradır və `[get, set, sub]` üçlüyünü qaytarır:

- `get()`：Cari vəziyyət qiymətini oxuyun
- `set(next)`：`Object.is` vasitəsilə müqayisə edərək təkrarları aradan qaldırır; dəyər dəyişdikdə bütün abunəçilərə xəbər verir və yeni dəyəri qaytarır
- `sub(fn)`：deyişiklik üçün `fn(cur)` geri çağırma funksiyasını qeydiyyatdan keçirir və abunədən çıxmaq üçün `() => boolean` funksiyasını qaytarır

### calc

`calc(dep_li, fn)` asılılıq mənbələri massivinə əsasən yalnız oxuna bilən reaktiv dəyər törədir və `[get, stop, sub]` üçlüyünü qaytarır:

- dep_li: asılılıq vəziyyətləri siyahısı; hər element `[get, ..., sub]` formatında reaktiv mənbədir
- fn(...values): hər bir asılılığın cari qiymətini qəbul edərək törəmə nəticəni hesablayan saf funksiya
- stop(): bütün yuxarı axın asılılıqlarına abunəliyi bir dəfəyə dayandırır; komponent silinərkən çağırıla bilər

### bind

dərhal cari qiymətlə `fn(src[0]())` funksiyasını bir dəfə çağırır, sonra isə sonrakı dəyişikliklərə abunə olur.

abunəliyi ləğv etmək üçün funksiya qaytarır; bu funksiya komponentin `unmount()` təmizləmə prosesi ilə birbaşa birləşdirilə bilər.
