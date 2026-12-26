---
publish: false
---

# Parvoz tekshiruv kodining ikkilik interfeysi

WebC ildiz katalogida `bun run captcha` buyrug‘ini ishga tushirib, mahalliy Bun xizmatini yoqing. Namoyish va server bir xil Wasm’dan foydalanadi.

```js
const [mount, open] = captcha('/captcha')
const drop = mount(dom, onDone)
```

- Savol olish uchun `/captcha` ga POST so'rov yuboriladi. Javob ketma-ket 16 baytlik savol raqami, 2 baytlik SVG uzunligi, SVG va 4333 baytlik o'yin ma'lumotlaridan iborat. O'yin ma'lumotlari 8 baytlik harakat urug'i, 5 baytlik boshlang'ich yo'nalish va 4320 baytlik almashinuvchi zarracha ma'lumotlaridan tashkil topgan. Har bir uchuvchi tomchida 288 ta zarracha mavjud; har bir zarracha uch bayt orqali uch o'lchamli joylashuv va yorqinlik ifodalangan. Server chiptada saqlangan uruq asosida patrul uchish, davomiy isbot va sakrashni qayta ijro etadi; mijoz joylashuv yoki teleportatsiya hodisalarini yubormaydi.
- Tasdiqlash uchun `/captcha/verify` ga savol raqami, 2 baytlik amallar soni, 4 baytlik trayektoriya tavsiflagichi, kadr-kadr amallar va trayektoriya yuboriladi. Har soniyada 20 qadam (fikslangan), maksimal 500 qadam va 63 ta trayektoriya nuqtasi. 22 baytlik sarlavha, amallar va trayektoriya bilan butun paket maksimal 837 bayt. Mijoz siqilmagan binar so'rov tanasini yuboradi; `Content-Length` bo'lishi shart. Har bir amalning eng yuqori biti o'q uzishni bildiradi, qolgan 7 bit sliding yo'lak pozitsiyasini bildiradi.
- Ko'p baytli butun sonlar kichik-ket (little-endian) tartibda; xabar turi `application/octet-stream`. gzip qo'llab-quvvatlanadigan holida javob siqiladi. Tasdiqlash muvaffaqiyatli bo'lsa 204, muvaffaqiyatsiz bo'lsa 422 qaytariladi; ikkalasining ham javob tanasi yo'q. Qayta urinish bosilgach, mijoz faqat shunda savolni qayta oladi. Har bir chipta faqat bir marta tasdiqlanadi.
- Bun servisida `maxRequestBodySize` 837 ga sozlanadi. Tasdiqlash yo'li uzunlik bildirilmagan so'rovlarni (411), limitdan oshgan so'rovlarni (413) va kontent kodlashiga ega so'rovlarni (415) rad etadi. Wasm qayta ijro etishdan oldin qadamlar soni, sarflangan vaqt va umumiy uzunlikni tekshiradi.
- Server `onTrace` ixtiyoriy callback’i orqali `{ id, commands, trace, passed }` ni o‘qiydi. Namoyish chiptani jarayon ichida saqlaydi, biznes sessiyasiga ulanmagan.
