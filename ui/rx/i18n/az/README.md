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

- `hook(replay = false)` `[on, emit]` qaytarır. Eyni geri çağırma funksiyası təkrar abunə olunduqda yalnız bir dəfə qeydiyyata alınır. `replay` aktivləşdirildikdə yeni abunəçilər son dəfə işə salınan parametrləri dərhal alırlar
- `val(init)`：reaktiv qiymət yaradır və `[get, set, sub]` qaytarır; qiymət dəyişmədikdə `Object.is` vasitəsilə bildiriş avtomatik keçirilir
- `calc(dep_li, fn)`：asılılıq siqnalları siyahısına əsasən törəmə hesablama qiyməti yaradır və `[get, unmount, sub]` qaytarır
- `bind(src, fn)`：callback-i dərhal bir dəfə icra edir və dəyişikliklərə abunə olur; abunədən çıxma funksiyasını qaytarır

## İxtiyari geri çağırma funksiyalarının qeydiyyatı və ləğvi

`setter(apply)` bir seçim və ya birlikdə əvəz ediləcək geri çağırma funksiyaları qrupu üçün qeydiyyat funksiyası yaradır. Məsələn, `let onError` və `const setOnError = setter((fn) => (onError = fn))`. `setOnError(fn)` çağırışı həmin qeydiyyat üçün ləğv funksiyasını qaytarır. Eyni funksiya təkrar təyin edildikdə köhnə ləğv funksiyası yeni qeydiyyatı ləğv etmir. `setOnError(null)` geri çağırma funksiyasını təmizləyir. Bir neçə parametrli qeydiyyatda `apply` bütün parametrləri ilkin ardıcıllıqla qəbul edir, ləğv zamanı isə bütün qrup bir anda təmizlənir.

## Tək çağırış üçün seçimlər

`optionsNew(define, defaults)` hər çağırış üçün müstəqil seçimlər yaradır. `define(update)` adlandırılmış tənzimləmə metodları qrupu qaytarır, `update` isə cari nümunəni yeniləyir və onu qaytarır. İstifadə qaydası üçün [Markdown renderleməsi](https://webc.site/zh/ui/markdown) bölmələrinə baxın.

## Sekmələr arası yayım

```js
import { bc } from './ui/rx/_.js'

const [post, on, close] = bc('my-app:updates')
const un = on((data) => console.log(data))
post(1)
un()
close()
```

`bc(name)` brauzerin yerli `BroadcastChannel` mexanizmindən istifadə edir. `post(data)` eyni mənşəli və eyni adlı kanaldakı digər nümunələrə mesaj göndərir. Bu nümunə öz göndərdiyi mesajları qəbul etmir. `on(fn)` əlaqəni kəsmə funksiyasını qaytarır, `close()` isə kanalı bağlayır.
