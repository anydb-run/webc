# Modal oyna (overlay, yopish tugmasi va Esc orqali yopish qoʻllab-quvvatlanadi)

Markazlashtirilgan xiralashtirilgan shisha modalli qalqib chiquvchi qatlam; karta mazmunini moslashtirish, fonga bosish va `Esc` tezkor tugmasi orqali yopishni qo‘llab-quvvatlaydi.

## Foydalanish misoli

```js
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
- `closable`: fonga bosish, yopish tugmasi va `Esc` orqali yopishga ruxsat berilishini belgilaydi, standart qiymati `true`
