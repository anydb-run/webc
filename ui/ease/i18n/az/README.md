# Animasiya proqresi və yumşaldma

Hərf formaları, mövqelər və şəffaflıq eyni zaman oxunda hesablanır. Funksiyaları yalnız tələb olunduqda idxal etmək kifayətdir; kəns və ya qrafik cihaz tələb olunmur.

```js
import { follow, mix, press, ramp, settle } from '../ease/_.js'

const opacity = ramp(seconds, 0.2, 0.8)
const offset = mix(16, 0, opacity)
const close = press(seconds, 0.2, 0.8)
const kick = settle(seconds - 0.8)
const next = follow(current, target, 12, dt, 0.001)
```

- `clamp(x)` ədədi 0 və 1 arasında saxlayır. Bu aralıqdakı qiymətlər üçün `smooth(x)` çağırılması, dəyişikliyin hər iki ucunda yavaşlamasını təmin edir.
- `progress(x, start, end)` 0 ilə 1 arasında məhdudlaşdırılmış xətti proqresi qaytarır. `ramp` eyni parametrləri qəbul edir və hamar proqres qaytarır. Başlama və bitmə qiymətlərini yerində dəyişmək proqresi tərsə çevrir. İkisi bir-birinə bərabər olduqda, proqres həmin anda 0-dan birbaşa 1-ə keçir.
- `press(x, start, end, power = 2.2)` qüvvət funksiyası ilə sürətləndirilmiş sıxma irəliləməsi qaytarır, başlanğıcda nəzakla açılış, sonda sürətlənmə ilə yerinə oturma. `power` nə qədər böyük olarsa, toqquşma ilə yapışmadan əvvəl hərəkət o qədər kəskin olur.
- `settle(t, damping = 18, freq = 34)` təmas anından sonra sönümləndirilmiş sinus darbe impulsu qaytarır. `t <= 0` olduqda 0 qaytarır, yerləşmə zamanı kiçik çöküş və ya sıçramanın üstəsinə əlavə edilməsi üçün uyğundur.
- `mix(a, b, u)` nisbətə görə interpolasiya edir. Nisbət 0–1 aralıqdan çıxdıqda, hərəkət ilkin istiqamət boyunca davam edir.
- `follow(from, to, rate, dt, eps = 0)` keçən saniyələr sayına `dt` əsasən hədəfə eksponensial yaxınlaşır. Müsbət `rate` nə qədər böyük olarsa, izləmə bir o qədər sürətli olur. Müsbət `eps` verildikdə, qalan məsafə bu qiymətdən kiçik olduqda birbaşa hədəf qaytarılır, bu da yeniləməni dayatmağa imkan verir.
- `TURN` bir tam dövrün radianlarını ifadə edir.

Funksiyalar oxutma vəziyyətini saxlamır, sayğac yaratmır və yüklənmənin ləğvi tələb etmir.
