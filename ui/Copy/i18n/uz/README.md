# Bir bosishda nusxalash tugmasi komponenti (muvaffaqiyat holati bildirishnomasi va avtomatik qayta tiklanish bilan)

Кўп платформали нусхалаш контроли Web ва Lynx остида бир хил функциявий примитивлар тўплами орқали ишлайди.

## Foydalanish misoli

```js
import Copy from './Copy/_.js'

const unmount = Copy(container, () => 'https://webc.site')
```

## Parametr tavsifi

- `dom`：ulashish uchun maqsad tugun
- `textGet`: nusxalash uchun bosilganda nusxalanadigan matnni o‘qiydigan funksiya `() => string`
- Қайтиш қиймати: `unmount()` тозалаш функцияси, йўқ қилиш воқеаси ва тил обунаси
