# Lokal barqaror kalit-qadr o'qish-yozish

Brauzer `localStorage`da matn o'qish-yozishni xavfsiz o'rab oladi, SSR yoki saqlash huquqi bo'lmagan muhitlarga mos.

## Ulash nuqtalari

Bo'sh bo'lmagan saqlash kaliti va qiymat satrini yuboring. `storeRead(key)` yozuv topilmasa yoki saqlash tizimi ishlamasa, bo'sh satr qaytaradi. Tuzilgan ma'lumotlarni saqlash zarur bo'lsa, kodlash usulini chaqiruvchi tomon tanlaydi. Har xil komponentlar bir-birining afzalliklarini yozib yubormaslik uchun alohida kalitlardan foydalanadi.

## Foydalanish misoli

```js
import { storeRead, storeWrite } from './ui/store/_.js'

const cur = storeRead('webc_pm')
storeWrite('webc_pm', 'bun')
```

## Eksport interfeysi

- `storeRead(key)`: matnli kalit-qadr o'qish, saqlash muhiti bo'lmasa yoki qiymat bo'sh bo'lsa bo'sh matn qaytaradi
- `storeWrite(key, val)`: matnli kalit-qadr yozish, `key` bo'sh bo'lsa yoki muhit qo'llab-quvvatlamasa jim o'tkazib yuboradi
