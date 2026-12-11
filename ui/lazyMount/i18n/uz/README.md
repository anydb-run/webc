# Asinxron modul joylashtirish va qayta yuklash yuklagichi

Sof JS asinxron sandbox ulash vositasi; ulash vaqtida avtomatik ravishda sof CSS asosidagi [Load](../Load/) yuklanish animatsiyasini ko‘rsatadi, dinamik `import()` ning poyga holatida bekor qilinishi, xatolarni qayd etish va bosish orqali qayta urinish tugmasini chiqarishni boshqaradi, uzilish paytida esa qo‘shimcha modullarning hayot siklini avtomatik ravishda tozalaydi.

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
