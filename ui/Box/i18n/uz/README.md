# Modal oyna (overlay, yopish tugmasi va Esc orqali yopish qoʻllab-quvvatlanadi)

Pop-up o‘rtada joylashadi, kartacha mazmunini moslashtirish mumkin. Kartacha ostidagi yumaloq yopish tugmasi yoki qoplamani bosish orqali uni yopish mumkin. Bir nechta pop-up ustma-ust joylashganda, `Esc` tugmasi faqat eng yuqorini yopadi.

## Ichiga joylangan kartachalar

`boxCard(cls?)` orqali pop-up bilan bir xil ko‘rinishga ega kartacha yarating. `$add(dom, card)` orqali uni sahifaga joylang, mazmun esa chaqiruvchi tomon ulanadi. Ichiga joylangan kartachalarda qoplama, yopish tugmasi va klaviatura kuzatuvi yo‘q; ular formani oldindan ko‘rishga mos keladi.

## Avval bog‘langan pop-uplar

- [Confirm](https://webc.site/zh/ui/Confirm) `await Confirm(标题, 说明)` orqali foydalanuvchining tasdig‘ini kutadi.
- [BoxMd](https://webc.site/zh/ui/BoxMd) `await BoxMd(url)` orqali Markdown hujjatini ko‘rsatadi.
- [Auth](https://webc.site/zh/ui/Auth) akkaunt boshqaruvini boshlab, kerak bo‘lsa kirish usullarini ro‘yxatga olib, bevosita `await authOpen()` ni chaqiradi.
- [Captcha](https://webc.site/zh/ui/Captcha) `const [, open] = init(load, submit)` dan foydalanadi, so‘ng `await open()` ni chaqiradi.
- [I18n](https://webc.site/zh/ui/I18n) va [Search](https://webc.site/zh/ui/Search) mos ravishda `i18nOpen` hamda `searchOpen` funksiyalarini taqdim etadi; ular chaqirilgach, pop-upni qo‘lda yopish funksiyasini qaytaradi.

## Foydalanuvchi harakatini kutish

```js
import { boxOpen } from './ui/Box/_.js'

const accepted = await boxOpen((card, done) => {
  const btn = document.createElement('button')
  btn.textContent = 'Tasdiqlash'
  card.append(btn)
  btn.addEventListener('click', done)
  return () => btn.removeEventListener('click', done)
}, 'ConfirmBox', signal)
```

`boxOpen(render, cls, signal?, dom?)` da `done()` chaqirilsa, tasdiqlanganligi bildiriladi va `true` qaytariladi. Qoplama, yopish tugmasi, Esc yoki bekor qilish signali `false` qaytaradi. Yopilishda avval mazmun olib tashlanadi, asl fokus tiklanadi, so‘ng kutish yakunlanadi.

## Pop-uplar va natijalarni boshqarish

- `boxDialog(render, cls, dom?)` `[result, close]` ni qaytaradi. `done(value)` chaqirilsa, jarayon yakunlanib, biznes natijasi qaytariladi; `close()` orqali yopilganda `await result` `false` qiymatini oladi.
- `boxScope(dialog)` `[open, dismiss]` ni qaytaradi. `await open(...args)` natijani kutadi. Tegishli sahifa uzilganda `dismiss()` chaqirilsa, faqat o‘sha sahifada ochilgan pop-up yopiladi, lekin joriy biznes amallari davom etadi.

## Yopilishni o‘z boshqarish

```js
const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'Maʼlumot')
  $add(card, title)
  return () => {}
})
```

## Parametr tavsifi

- Standart eksport `Box(render, dom?, cls?, onClose?, closable?)` pop-upni qo‘lda yopish uchun `close()` funksiyasini qaytaradi.
- `render(card, boxClose)`: oyna kontentini joylaydi va tozalash closureʻini qaytara oladi
- `dom`: joylashtirish uchun konteyner, standart `$root()` ishlatiladi
- `cls`: `.Box` ildiz tuguniga qoʻshiladigan qoʻshimcha klass nomi (masalan, `Wide` — keng oyna)
- `onClose`: oyna yopilgandan keyingi xabar callbackʻi
- `closable`: fonga bosish, yopish tugmasi va `Esc` orqali yopishga ruxsat berilishini belgilaydi, standart qiymati `true`
