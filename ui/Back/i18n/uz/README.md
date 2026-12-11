# Doiraviy xiralashgan shisha qaytish tugmasi

Umumiy asboblar tugmasi standartlariga mos doiraviy xiralashgan shisha qaytish tugmasi; havola orqali o'tish va o'ziga xos bosish callback'ini qo'llab-quvvatlaydi.

## Ishlatish misoli

```js
const unmount = Back(nav_left, '/', () => history.back())
```

## Parametrlar va qaytariladigan qiymatlar

- `dom`: joylash uchun asosiy tugun
- `href`: o'tish havolasi manzili, standart qiymati `'/'`; bo'sh satr uzatilganda bosiladigan tugma sifatida chiziladi
- `onTap(e)`: ixtiyoriy bosish callback'i
- Qaytariladigan qiymat: `unmount()` tozalash funksiyasi, tugunni olib tashlaydi va voqealar hamda til obunalarini ozod qiladi
