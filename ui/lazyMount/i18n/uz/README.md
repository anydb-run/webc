# Asinxron modul joylashtirish va qayta yuklash yuklagichi

Yuklash paytida darhol [Load](../Load/) ko'rsatiladi, muvaffaqiyatsiz bo'lsa, qayta urinish tugmasi ko'rsatiladi. Yechilgandan keyin kechikkan natijalar e'tiborga olinmaydi.

## Ulanish nuqtalari

Majburiy parametrlar — host va `loader(signal)`. Loader modulni qaytaradi, modulning default funksiyasi hostni qabul qiladi va yechish funksiyasini qaytara oladi. Yuklash muvaffaqiyatli bo'lsa yoki qayta urinish tugmasi ko'rsatilsa, ixtiyoriy `onReady()` bajariladi. `errTextGet()` qayta urinish matnini ta'minlaydi. Yechish funksiyasi chaqirilgandan keyin kechikkan modullar qayta ulanmaydi.

## Ishlatish misoli

```js
import lazyMount from './ui/lazyMount/_.js'

const unmount = lazyMount(
  demo_box,
  () => import('./demo.js'),
  () => {},
  () => 'Yuklash muvaffaqiyatsiz, qayta urinish uchun bosing'
)
```

## Parametrlar va qaytariladigan qiymatlar

- `host`: joylashtiriladigan konteyner tuguni
- `loader`: Promise qaytaradigan modul yuklash funksiyasi `() => import(...)`, u standart eksport sifatida `(dom) => unmount` funksiyasini taqdim etishi kerak
- `onReady`: ixtiyoriy yakunlovchi callback (muvaffaqiyatli joylashtirilgandan yoki qayta yuklash tugmasi chiqarilgandan keyin ishga tushadi)
- `errTextGet`: ixtiyoriy xato matnini o'qish funksiyasi `() => string`
- `unmount()` tozalash funksiyasini qaytaradi: tugallanmagan yuklashlarni bekor qiladi va joylashtirilgan quyi ko'rinishlarni uzadi

## Modul va ma'lumotlarni bir vaqtda yuklash

`lazyView(host, load, render, failed?, onReady?, target?)` maxsus konteynerda kutish holatini ko'rsatadi. Har bir urinishda yangi `AbortSignal` `load` ga uzatiladi. Muvaffaqiyatdan keyin `render(result)` chaqiriladi, u tozalash funksiyasini qaytara oladi. O'z qayta urinish tugmasi kerak bo'lsa, `failed(button, host)` ni uzating. `target` bandlik holatini belgilovchi tuganni ko'rsatadi.

[Box](../Box/) render callback'ida `lazyDialog(card, load, render, failed?)` ni chaqiring; bu darhol pop-up'ga fokus beradi va `aria-busy` belgisini qo'yadi. Qaytarilgan tozalash funksiyasini pop-up'ga topshiring, yopilganda so'rov bekor qilinadi.

```js
const close = Box((card) =>
  lazyDialog(
    card,
    (signal) => Promise.all([import('./detail.js'), readDetail(signal)]),
    ([{ default: detail }, data]) => detail(card, data)
  )
)
```
