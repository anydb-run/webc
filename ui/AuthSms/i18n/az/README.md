# Mobil telefon və SMS ilə giriş plagini

[Auth](../Auth/) üçün nəzərdə tutulmuş müstəqil mobil kanal plagini; tələb olunduqda SMS ilə giriş, mobil parol ilə giriş, təsdiq kodunun göndərilməsi, parolun sıfırlanması və qeydiyyat geri çağırmasını daxil edir.

## İstifadə qaydası

```js
import { use } from './ui/user/_.js'
import authSms from './ui/AuthSms/_.js'

const off = use(
  authSms(loginSms, loginPhone, sendSms, resetPhone, signupPhone, 'auth')
)
```

- Parametrlər mövqeyinə görə ötürülür: `(smsLogin?, phoneLogin?, send?, reset?, signup?, phone_name = 'auth')`.
- Mobil parol ilə giriş və SMS ilə giriş eyni anda aktivləşdirildikdə, yuxarıdakı səhifəciklər tələb olunduqda dinamik yükləmə yolu ilə [DropChoice](../DropChoice/) vasitəsilə alt üsullar arasında keçid təmin edir.
- Üsullardan yalnız biri aktivləşdirildikdə `DropChoice` yüklənmir.
- [InputPhone](../InputPhone/) yalnız mobil forma açıldıqda dinamik `import` vasitəsilə tələb olunduqda yüklənir.
