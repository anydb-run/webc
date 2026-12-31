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

## Mavjud kontentga ehtiyoj boʻyicha ulash

`lazyCached(host, un_li, [load, peek], render)` [preload](../preload/) bilan birga ishlatiladi. Kesh mavjud boʻlsa, render sinxron amalga oshiriladi; birinchi yuklanishda vaqtinchalik tarmoqchada yuklanish holati koʻrsatiladi. Yuklash muvaffaqiyatsiz tugasa, qayta urinish tugmasi orqali yuklash funksiyasi qayta chaqiriladi. Boʻlim koʻrinishlarining tozalash funksiyalarini ham oʻsha `un_li` ga joylashtirib, sahifadan chiqqanda boshqalar bilan birga ozod eting. Keshni sinxron oʻqish kerak boʻlmasa, toʻgʻridan-toʻgʻri `lazySlot(host, un_li, load, render)` dan foydalanish mumkin.

## Parallel yuklab olish

`lazyGroup(host, un_li, load_li, render)` har bir yuklab olish funksiyasini bir vaqtning o'zida chaqiradi va ular uchun umumiy bitta yuklab olish bildirishnomasidan foydalanadi. Barcha natijalar tayyor bo'lgach, `render` natijalar massivini asl tartibda qabul qiladi. Yuklab olish funksiyalari barchasi sinxron qaytarsa, natija bevosita renderlanadi. Bitta element muvaffaqiyatsiz bo'lsa, butun guruhni qayta sinab ko'rish mumkin; [loadCached](../preload/) bilan birgalikda muvaffaqiyatli olingan natijalardan qayta foydalanish mumkin. Unmount qilgandan keyin kechikib kelgan natijalar e'tiborga olinmaydi.

`lazyCached` va `lazySlot` funksiyalarining so'nggi ixtiyoriy parametri `progress` standart holatda `true` bo'ladi. Asosiy operatsiyaga ta'sir qilmaydigan qo'shimcha kontent uchun `false` qiymatini o'tkazib, yuklab olish bildirishnomasini chiqarib tashlash mumkin; muvaffaqiyatsizlik paytida qayta sinash tugmasi baribir ko'rsatiladi.
