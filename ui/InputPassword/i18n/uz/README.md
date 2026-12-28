# Ko'rsatish mumkin bo'lgan parol kiritish maydoni

`webc add InputPassword` komandasini ishga tushiring. Komponent [Input](https://webc.site/zh/ui/Input) ning suzuvchi yorlig'i va tabiiy kiritish maydonidan foydalanadi. O'ng tomondagi ko'z belgisini bosib, parolni ko'rsatish yoki yashirish rejimini almashtiring; kiritilgan qiymat va kursor joyi saqlanib qoladi.

```js
import InputPassword from './ui/InputPassword/_.js'

const [input, init, unmount] = InputPassword(form)
input.name = 'new_password'
input.autocomplete = 'new-password'
input.required = true
init('Yangi parol', 'Yangi parolni kiriting')
```

- `InputPassword(dom, value?, cls?)` standart holda parolni yashiradi, boshlang'ich qiymat bo'sh. `cls` uchun `Sm`, `Err` kabi [Input uslublaridan](https://webc.site/zh/ui/Input) foydalanish mumkin.
- Kirishda standart holda `current-password` ishlatiladi. Ro'yxatdan o'tish yoki parolni qayta tiklashda `input.autocomplete` ni `new-password` ga o'rnating.
- `init(label, hint?)` yorliq va fokus ko'rsatmasini bir vaqtda yangilaydi; ko'rsatma ko'rsatilmaganda eski ko'rsatma o'chiriladi. `$i18n` qaytishida chaqirish mumkin. Ko'rish tugmasining ekranni o'qib berish matni komponent tomonidan o'z-o'zidan yangilanadi.
- `input.disabled = true` deb belgilanganda ko'rish tugmasi yashiriladi. `unmount()` ni chaqirish parolni tozalaydi, tugmani va tinglovchilarni olib tashlaydi.
