# Modal oyna (overlay, yopish tugmasi va Esc orqali yopish qoʻllab-quvvatlanadi)

Markazlashgan frosted-glass modal qatlam, moslashtirilgan kartochka kontenti va yopish callbackʻini qoʻllab-quvvatlaydi.

## Foydalanish misoli

```js
import Box from './Box/_.js'
import { $add, $div, $txt } from '@webc.site/web'

const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'Maʼlumot')
  $add(card, title)
  return () => {}
})
```

## Parametr tavsifi

- `render(card, boxClose)`: oyna kontentini joylaydi va tozalash closureʻini qaytara oladi
- `dom`: joylashtirish uchun konteyner, standart `$root()` ishlatiladi
- `cls`: `.Box` ildiz tuguniga qoʻshiladigan qoʻshimcha klass nomi (masalan, `Wide` — keng oyna)
- `onClose`: oyna yopilgandan keyingi xabar callbackʻi
- `closable`: overlay, oʻng yuqoridagi tugma va `Esc` orqali yopishga ruxsat beryormi, standart `true`
