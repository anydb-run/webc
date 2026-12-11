# Lokal barqaror kalit-qadr o'qish-yozish

Brauzer `localStorage`da matn o'qish-yozishni xavfsiz o'rab oladi, SSR yoki saqlash huquqi bo'lmagan muhitlarga mos.

## Foydalanish misoli

```js
import { storeRead, storeWrite } from './ui/store/_.js'

const cur = storeRead('webc_pm')
storeWrite('webc_pm', 'bun')
```

## Eksport interfeysi

- `storeRead(key)`: matnli kalit-qadr o'qish, saqlash muhiti bo'lmasa yoki qiymat bo'sh bo'lsa bo'sh matn qaytaradi
- `storeWrite(key, val)`: matnli kalit-qadr yozish, `key` bo'sh bo'lsa yoki muhit qo'llab-quvvatlamasa jim o'tkazib yuboradi
