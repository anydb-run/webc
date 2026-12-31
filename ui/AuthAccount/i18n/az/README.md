# Çoxlu hesab idarəetmə plagini

[Auth](../Auth/) üzrə müstəqil hesab siyahısı və keçid plagini; qeydiyyatdan keçməmiş halda [ManageList](../ManageList/), [Avatar](../Avatar/), [Pop](../Pop/) və [Scroll](../Scroll/) yüklənmir.

## İstifadə

```js
import { use } from './ui/user/_.js'
import authAccount from './ui/AuthAccount/_.js'

const off = use(authAccount(renderAvatar))
```

- İstifadə oluna bilən `renderAvatar(dom, avatar)` parametri avatarın fərdiləşdirilmiş şəkildə göstərilməsini təmin edir; göstərilmədikdə standart olaraq [Avatar](../Avatar/) istifadə olunur.
- Siyahıdakı çıxış etmiş hesabların yenidən daxilolma hərəkəti hazırda qeydiyyatdan keçmiş kanal və üçüncü tərəf plaginləri tərəfindən dinamik şəkildə müəyyənləşdirilir.
- Bu plagin qeydiyyatdan keçirilmədikdə `Auth` birbaşa daxilolma formasına keçir və hesab siyahısı ilə siyahıya qayıtma düyməsi göstərilmir.
