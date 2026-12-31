# Elektron pochta orqali kirish va ro'yxatdan o'tish plagini

[Auth](../Auth/) uchun mo'ljallangan mustaqil elektron pochta kanali plagini; zaruratga qarab elektron pochta paroli orqali kirish, tekshiruv kodi yuborish, parolni qayta tiklash va ro'yxatdan o'tish qayta yuborishlarini qo'shadi.

## Ishlatish tartibi

```js
import { use } from './ui/user/_.js'
import authMail from './ui/AuthMail/_.js'

const off = use(authMail(loginEmail, sendEmail, resetEmail, signupEmail))
```

- Parametrlar o'z joyi bo'yicha uzatiladi: `(login, send?, reset?, signup?)`.
- `send` yoki `signup` ko'rsatilmaganda ro'yxatdan o'tish kirish nuqtasi yashiriladi; `login`, `send` yoki `reset` ko'rsatilmaganda parolni qayta tiklash kirish nuqtasi yashiriladi.
- Elektron pochta kiritish maydoni [Input](../Input/) faqat elektron pochta formasini ochganda dinamik `import` orqali zaruratga ko'ra yuklanadi.
- `off()` chaqirilishi orqali ushbu plaginni istalgan vaqtda bekor qilish mumkin; Auth interfeysi navigatsiya paneli hamda ro'yxatdan o'tish/parolni qayta tiklash kirish nuqtalarini real vaqtda yangilaydi.
