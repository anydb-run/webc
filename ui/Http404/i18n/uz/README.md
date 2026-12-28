# 404 xato sahifasi komponenti

Markazlashgan 404 ogohlantirishi va suyuq shisha kichkina arvoq bilan o'zaro ta'sirlashuv komponenti; ko'z qorachiq izlashi, g'azabli lazer otish hamda bosilganda portlab qayta paydo bo'lish «pasxalkasi»ni o'z ichiga oladi. `setHref` va `$i18n` orqali maqsadli manzil hamda tildan o'z joyida almashtirish mumkin.

## Ulanish bo'yicha asosiy nuqtalar

Statik saytlar uchun bosh sahifa manzilini kiritish kifoya. Bir sahifali ilovalar orqaga navigatsiyasini o'ziga olishi kerak bo'lsa, `onHome(href, event)` funksiyasini taqdim eting. Til almashtirilgach `setHref(next)` chaqiriladi, qaytarish funksiyasi yangi manzilni qabul qiladi. Xato sahifasidan chiqilganda `unmount()` chaqiriladi.

## Ishlatish misoli

```js
import Http404 from '@webc.site/ui/Http404.js'

const [setHref, unmount] = Http404(document.body, '/zh/', (href) => {
  history.pushState(null, '', href)
})
```

## Parametrlar va qaytariladigan qiymatlar

- `dom`: joylashtiriladigan nishon konteyner elementi
- `home_href`: bosh sahifa havolasi manzili, taqsimiy qiymati `'/'`
- `onHome(href, event)`: qaytish tugmasi bosilishini bloklash uchun ixtiyoriy callback (odatda PJAX orqali o'tishda ishlatiladi)
- Qaytariladigan qiymat `[setHref, unmount]`: `setHref(next_href)` qaytish tugmasi havolasini yangilaydi, `unmount()` animatsiya siklini, lazer/kanvas qatlamlarini tozalaydi va komponentni yo'q qiladi
