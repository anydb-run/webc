# Telefon va SMS orqali kirish plagini

[Auth](../Auth/) uchun mo‘ljallangan mustaqil telefon kanali plagini; talabga ko‘ra SMS orqali kirish, telefon paroli bilan kirish, tekshirish kodini yuborish, parolni qayta tiklash va ro‘yxatdan o‘tish qaytishlarini kiritadi.

## Ishlatish tartibi

```js
import { use } from './ui/user/_.js'
import authSms from './ui/AuthSms/_.js'

const off = use(
  authSms(loginSms, loginPhone, sendSms, resetPhone, signupPhone, 'auth')
)
```

- Parametrlar o‘rni bo‘yicha uzatiladi: `(smsLogin?, phoneLogin?, send?, reset?, signup?, phone_name = 'auth')`.
- Telefon paroli bilan kirish va SMS orqali kirish bir vaqtda yoqilganda, yuqoridagi yorliqlar talabga ko‘ra [DropChoice](../DropChoice/) ni dinamik ravishda yuklab, qo‘shimcha usullar o‘rtasida almashish imkonini beradi.
- Faqat bitta usul yoqilganda, `DropChoice` yuklanmaydi.
- [InputPhone](../InputPhone/) telefon shakli ochilgandagina dinamik `import` orqali talabga ko‘ra yuklanadi.
