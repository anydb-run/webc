# Element tashqarisidagi bosishni kuzatish

Sahifadagi bosish voqealarini kuzatadi; bosilgan nishon belgilangan ildiz tugunining ichida boʻlmasa, qaytarish funksiyasi ishga tushadi. Bu suzma oynalar va pastga ochiladigan menyularni yopish uchun mos keladi.

## Ishlatish misoli

```js
import { onOutTap } from './ui/outTap/_.js'

const un = onOutTap(menu_root, () => {
  closeMenu()
})
```

## Parametrlar va qaytariladigan qiymatlar

- `root`: chegaralovchi konteyner tuguni; uning ichidagi bosishlar qaytarish funksiyasini ishga tushirmaydi
- `fn(event)`: tashqi hudud bosilganda ishga tushadigan qaytarish funksiyasi
- Global bosish kuzatuvini olib tashlash uchun foydalaniladigan tozalash funksiyasini qaytaradi
