# Klaviatura giriş vəziyyətinin müəyyənləşdirilməsi və əlçatanlıq tetikləməsi

Redaktə oluna bilən giriş elementlərinin müəyyənləşdirilməsini və Enter / Space klaviatura aktivləşdirməsinin bağlanmasını təmin edir; xüsusi düymələr və ümumi qısa yollar üçün istifadə oluna bilər.

## Birləşdirmənin əsas məqamları

Xüsusi idarəetmə elementini klaviatura ilə aktivləşdirmək üçün `onKeyTap(el, fn)` vasitəsilə Enter və boşluq düymələrini bağlayın, ayırma zamanı isə qaytarılan ayırma funksiyasını icra edin. Nativ düymələr artıq klaviatura ilə aktivləşdirmə davranışına malikdir. Səhifədəki qısa yollar üçün əvvəlcə `isEditable(event.target)` vasitəsilə mətn girişlərini istisna edə bilərsiniz.

## İstifadə nümunəsi

```js
import { isEditable, onKeyTap } from './ui/key/_.js'

if (!isEditable(e.target)) openSearch()
const un = onKeyTap(btn_el, () => handleClick())
```

## İxrac olunan interfeyslər

- `isEditable(el)`: Elementin `INPUT`, `TEXTAREA`, `SELECT` və ya redaktə oluna bilən sahə olub-olmadığını müəyyənləşdirir
- `onKeyTap(el, fn)`: Nativ olmayan düymə elementlərinə `Enter` və `Space` düymələri ilə tetikləməni bağlayır və bağlanma funksiyasını qaytarır

## Siyahılar, qəfəslər və vərəqələr

- `verticalStep(event)` yuxarı ox düyməsinə basıldıqda `-1`, aşağı ox düyməsinə basıldıqda isə `1` qaytarır.
- `horizontalStep(event, root?)` oxu istiqamətinə uyğun olaraq sol və sağ ox düymələrini emal edir. Varsayılan olaraq sənədin istiqamətinə əsaslanır; konteyner ötürüldükdə isə konteynerin faktiki düzülüş istiqamətinə görə müəyyənləşdirilir.
- Hər iki funksiya yalnız müvafiq istiqamət oxu düymələrinin varsayılan davranışını dayandırır. Digər düymələr, giriş üsulu ilə simvollar yazılan zaman basılan düymələr və artıq emal olunmuş hadisələr üçün `0` qaytarılır.
- `cycleIndex(index, delta, size)` `1` və ya `-1` addımla siyahının bir ucundan digərinə dövr edir. Seçim edilməyibsə ilk və ya son elementdən başlayır; boş siyahı üçün `-1` qaytarır.
