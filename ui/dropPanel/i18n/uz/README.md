# Ishga tushiruvchi tugma yonida suzuvchi qatlamni ochish va yopish vaqtini boshqarish

Select, SelectSearch, DropMenu va InputDate komponentlarida qayta ishlatiladi. Lg ning LgPanel uslubida chekralar, yumaloq burchaklar, fon va soyalar birlashtiriladi. Suzuvchi qatlam brauzerning eng yuqori qatlamida joylashtirilib, aylanadigan konteynerda kesib tashlanishining oldi olinadi. Chaqiruvchi tomon mazmun, rol, ishga tushiruvchi voqea va ochilgandan keyingi fokus uchun javob beradi.

```js
const panel = dropPanel(root, trigger, menu)
panel.open()
```

- `root` tarkibiga ishga tushiruvchi tugma `trigger` va suzuvchi qatlam `menu` kiradi. To'rtinchi parametrda joylashtirish elementi belgilanadi, standart holatda tugma ishlatiladi.
- Beshinchi parametr `fit(menu, width, height)` to'r o'lchamini tashqi qator kengligi va mavjud balandlik asosida moslashga imkon beradi, avvaliga yuqori tomonda ko'rsatiladi.
- `isOpen()` holatni tekshiradi. Ishga tushiruvchi elementning `aria-expanded` atributi ochilgan holatni bildiradi, suzuvchi qatlam uslubini `:popover-open` orqali tanlash mumkin. `position()` mazmun o'zgarganidan keyin joylashuvni qayta belgilaydi.
- `close()` qatlamni yopadi, `dismiss()` esa fokusni bir vaqtda tugmaga qaytaradi. Esc tugmasini bosish `dismiss()` bilan bir xil. Tashqarini bosish, fokusning chiqib ketishi, tashqi qatorni aylantirish yoki oynaning o'lchamini o'zgartirishda qatlam yopiladi.
- `unmount()` qatlamni yopadi va kuzatuvlarni tozalaydi, tugunni esa chaqiruvchi tomon olib tashlaydi.
