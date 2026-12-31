# Üçüncü tərəf icazəli giriş plagini

[Auth](../Auth/) üçün nəzərdə tutulmuş müstəqil üçüncü tərəf hesab giriş plagini; icazə geri çağırma funksiyasını və platforma siyahısını tələb üzrə daxil edir, giriş forması açıldıqda isə [DropBar](../DropBar/) modulunu dinamik yükləyir.

## İstifadə qaydası

```js
import { use } from './ui/user/_.js'
import authOauth from './ui/AuthOauth/_.js'
import PROVIDER_LI from './ui/AuthOauth/provider_li.js'

const off = use(authOauth(authorize, PROVIDER_LI))
```

- Parametrlər mövqeyi üzrə ötürülür: `(authorize, provider_li)`.
- Hər bir elementin formatı `[Görünən ad, CSS sinfi, platformanın rəqəmsal ID-si]`-dir, ID isə `1` ilə `8` aralıqda olmamalıdır.
- `provider_li.js` faylı doqquz geniş istifadə olunan platformanı və onlara uyğun ikonka üslublarını özündə ehtiva edir; fərdi platformalar yaratdıqda bu faylı idxal etmək mütləq deyil.
