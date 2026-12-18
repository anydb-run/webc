# Təmiz CSS yüklənmə animasiyası

`Lg` dizayn tokenləri əsasında həyata keçirilmiş, yalnız üslublarla işləyən yüngül halqavari yüklənmə animasiyası komponenti; standart olaraq təmkinli neytral boz tonlardan istifadə edir (`--c-load` ilə üzərinə yazmaq mümkündür), hərəkətə həssaslığı azaldan animasiya parametrlərinə avtomatik uyğunlaşır və heç bir JS işləmə vaxtı ixracı yoxdur.

## İstifadə nümunəsi

```js
import './ui/Load/_.js'

const box = $div('LoadBox')
$add(box, $span('Load'))
```

## Üslub siniflərinin izahı

- `.Load`: standart `24x24px` halqavari yüklənmə göstəricisi
- `.Load.Sm`: kompakt `16x16px` sətrdaxili və ya düymə ölçülü göstərici
- `.Load.Big`: `36x36px` diqqətçəkən yüklənmə göstəricisi
- `.LoadBox`: mərkəzləşdirilmiş yer tutucu konteyner (standart minimum hündürlük `120px`), adətən asinxron məzmun yerləşdirilməzdən əvvəl yer tutmaq üçün istifadə olunur
