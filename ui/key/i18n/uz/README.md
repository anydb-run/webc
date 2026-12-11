# Klaviatura orqali kiritish holatini aniqlash va kamsitilmaslik rejimida ishga tushirish

Tahrirlanadigan kiritish elementlarini aniqlash va Enter / Space klaviatura tugmalari orqali faollashtirishni bog‘lash imkonini beradi; maxsus tugmalar va global tezkor tugmalar uchun mo‘ljallangan.

## Ishlatish misoli

```js
import { isEditable, onKeyTap } from './ui/key/_.js'

if (!isEditable(e.target)) openSearch()
const un = onKeyTap(btn_el, () => handleClick())
```

## Eksport qilinadigan interfeyslar

- `isEditable(el)`：element `INPUT`, `TEXTAREA`, `SELECT` yoki tahrirlanadigan hudud ekanligini aniqlaydi
- `onKeyTap(el, fn)`：nativ bo‘lmagan tugma elementlariga `Enter` va `Space` tugmalari orqali ishga tushirishni bog‘laydi hamda bog‘lanishni bekor qilish funksiyasini qaytaradi
