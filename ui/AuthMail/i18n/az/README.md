# E-poçtla giriş və qeydiyyat plagini

[Auth](../Auth/) üçün nəzərdə tutulmuş ayrıca e-poçt kanalı plagini; e-poçt-parol ilə giriş, təsdiq kodunun göndərilməsi, parolun sıfırlanması və qeydiyyat geri çağırışı funksiyalarını tələb üzrə daxil edir.

## İstifadə qaydası

```js
import { use } from './ui/user/_.js'
import authMail from './ui/AuthMail/_.js'

const off = use(authMail(loginEmail, sendEmail, resetEmail, signupEmail))
```

- Parametrlər mövqeyi üzrə ötürülür: `(login, send?, reset?, signup?)`.
- `send` və ya `signup` göstərilmədikdə qeydiyyat girişi gizlədilir; `login`, `send` və ya `reset` göstərilmədikdə parolun sıfırlanması girişi gizlədilir.
- E-poçt giriş qutusu komponenti [Input](../Input/) yalnız e-poçt forması açıldıqda dinamik `import` vasitəsilə tələb üzrə yüklənir.
- `off()` çağırılmaqla bu plagin istənilən vaxt deaktiv edilə bilər; Auth interfeysi naviqasiya panelini, həmçinin qeydiyyat və parolun sıfırlanması girişlərini dərhal yeniləyir.
