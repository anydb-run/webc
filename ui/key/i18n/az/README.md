# Klaviatura giriş vəziyyətinin müəyyənləşdirilməsi və əlçatanlıq tetikləməsi

Redaktə oluna bilən giriş elementlərinin müəyyənləşdirilməsini və Enter / Space klaviatura aktivləşdirməsinin bağlanmasını təmin edir; xüsusi düymələr və ümumi qısa yollar üçün istifadə oluna bilər.

## İstifadə nümunəsi

```js
import { isEditable, onKeyTap } from './ui/key/_.js'

if (!isEditable(e.target)) openSearch()
const un = onKeyTap(btn_el, () => handleClick())
```

## İxrac olunan interfeyslər

- `isEditable(el)`: Elementin `INPUT`, `TEXTAREA`, `SELECT` və ya redaktə oluna bilən sahə olub-olmadığını müəyyənləşdirir
- `onKeyTap(el, fn)`: Nativ olmayan düymə elementlərinə `Enter` və `Space` düymələri ilə tetikləməni bağlayır və bağlanma funksiyasını qaytarır
