# Bir kliklə kopyalama düyməsi komponenti (uğur vəziyyəti göstəricisi və avtomatik sıfırlama ilə)

Platformalar arası kopyalama elementi Web və Lynx altında eyni funksional primitivlər dəsti ilə işləyir.

## İstifadə nümunəsi

```js
import Copy from './Copy/_.js'

const unmount = Copy(container, () => 'https://webc.site')
```

## Parametrlərin izahı

- `dom`：yükləmə hədəf düyünü
- `textGet`：kopyalama zamanı kopyalanacaq mətni oxuyan funksiya `() => string`
- `unmount()` təmizləmə funksiyası, hadisələri və dil abunəliklərini məhv edir
