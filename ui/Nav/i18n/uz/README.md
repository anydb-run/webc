# Shaffof suzuvchi shiftaga yopishqoq navigatsiya paneli

Shaffof, doirasiz ikki tomonlama slotli navigatsiya paneli; skroll konteyner orqali pastga siljiganda avtomatik yashirish va yuqoriga siljiganda ko‘rsatish imkonini beradi.

## Ishlatish misoli

```js
const [left, right, unmount] = Nav(scroll_inner, scroll_view)
```

## Parametrlar va qaytariladigan qiymatlar

- `dom`：ulanadigan asosiy tugun
- `scroll_view`：ixtiyoriy skrollni kuzatadigan konteyner; uzatilganda pastga siljiganda yashirish, yuqoriga siljiganda ko‘rsatish funksiyasi faollashtiriladi
- Qaytaradi `[left, right, unmount]`：chap va o‘ng slot konteynerlari hamda bekor qilish va tozalash funksiyasi
