# Doiraviy xiralashgan shisha qaytish tugmasi

Umumiy asboblar tugmasi standartlariga mos doiraviy xiralashgan shisha qaytish tugmasi; havola orqali o'tish va o'ziga xos bosish callback'ini qo'llab-quvvatlaydi.

## Ulash nuqtalari

Havola uchun faqat `Back(dom, href)` beriladi. Yo‘lni ulashda `onTap(event)` ni ham qo‘shing, komponent havolaning standart o‘tishini to‘xtatadi va yo‘nalishni qaytash funksiyasi belgilaydi. Sodda tugma uchun bo‘sh manzil ishlatiladi. Navigatsiyani olib tashlashda qaytarilgan bekor qilish funksiyasini chaqiring.

## Ishlatish misoli

```js
const unmount = Back(nav_left, '/', () => history.back())
```

## Parametrlar va qaytariladigan qiymatlar

- `dom`: joylash uchun asosiy tugun
- `href`: o'tish havolasi manzili, standart qiymati `'/'`; bo'sh satr uzatilganda bosiladigan tugma sifatida chiziladi
- `onTap(e)`: ixtiyoriy bosish callback'i
- Qaytariladigan qiymat: `unmount()` tozalash funksiyasi, tugunni olib tashlaydi va voqealar hamda til obunalarini ozod qiladi
