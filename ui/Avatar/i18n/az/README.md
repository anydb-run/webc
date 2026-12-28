# Dairəvi avatar

`webc add Avatar` əmrini işə salın. Avatar hesablar siyahısında və ya profil göstərilir; şəkil mərkəzdən dairəvi şəkildə kəsilir.

```js
import Avatar from './ui/Avatar/_.js'

const unmount = Avatar(host, '/avatars/mira.webp', 'Mira')
```

- `Avatar(dom, url, alt?)` şəkli yerləşdirir və silinmə funksiyasını qaytarır. Şəklin yanında artıq ləqəb varsa, alternativ mətn göstərilmir.
- Avatar ünvanı olmadıqda yerləşdirməyə ehtiyac yoxdur. Şəkil yüklənə bilmədikdə komponent özü silinir; ilk hərf, yer tutucu şəkil və ya xarab şəkil göstərilmir.
- Statik avatarlarda `avatarClass(dom, cls, alt?)` adlı eksportdan istifadə etmək olar. `.Avatar.Sunset` üçün `background-image: url('./svg/sunset.svg')` təyin edib `avatarClass(host, 'Sunset', 'Mira')` çağırmağınız kifayətdir. Qaytarılan dəyər də eynilə silinmə funksiyasıdır.
- Standart diametr 40 pikseldir. Konteynerə `--avatar-size` təyin edərək ölçünü dəyişmək olar. Səhifədən çıxarkən `unmount()` çağırın.

[Auth](https://webc.site/zh/ui/Auth) hesablar siyahısındakı seçmə avatar ünvanlarından istifadə edir. Avatar hesab sətirinin sonunda yerləşir. Oturumu bağlanmış hesabın avatarı üzərində boz filtr tətbiq olunur; digər hesabların avatrları orijinal rənglərdə saxlanılır.
