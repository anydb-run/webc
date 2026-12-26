# Side — yon panel

Shisha uslubidagi sirpanib chiqadigan yon panel komponenti; ichida `ui/Scroll` virtual aylantirish, niqob orqali yopish, Esc tugmasi va mobil qurilmalarda sirpanish ishorasi orqali yopish funksiyalari mavjud.

## Ulashish nuqtalari

Host va `render(body, close)` ni o'tkazib shyovka yaratiladi, keyin `open()` chaqirilib u ko'rsatiladi. `close()` shyovkani yashiradi, lekin mazmunini saqlab qoladi; agar belgilangan bo'lsa, `onClose()` ham bajariladi. Uni butunlay olib tashlash uchun `unmount()` chaqiriladi, bu esa mazmunni renderlash funksiyasi qaytargan tozalash mantiqini ham ijro etadi.

## Ishlatish

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'Panel mazmuni'
  item.onclick = close
  body.append(item)
})

side.open()
```

## Parametrlar

- `dom`: panel tugunini joylashtiradigan ota-konteyner
- `render(body, close)`: mazmunni renderlash uchun qaytish funksiyasi; tozalash funksiyasini qaytarishi mumkin
- `side`: sirpanib chiqish yo'nalishi; tanlanadigan qiymatlar: `'left'` (standart), `'right'`, `'top'`, `'bottom'`
- `onClose`: yopilganda ishga tushadigan qaytish funksiyasi

`{ open, close, toggle, isOpen, body, sync, unmount }` ni qaytaradi.
