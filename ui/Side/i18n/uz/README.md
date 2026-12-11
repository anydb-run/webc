# Side — yon panel

Shisha uslubidagi sirpanib chiqadigan yon panel komponenti; ichida `ui/Scroll` virtual aylantirish, niqob orqali yopish, Esc tugmasi va mobil qurilmalarda sirpanish ishorasi orqali yopish funksiyalari mavjud.

## Ishlatish

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, 'left', (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'Panel mazmuni'
  item.onclick = close
  body.append(item)
})

side.open()
```

## Parametrlar

- `dom`: panel tugunini joylashtiradigan ota-konteyner
- `side`: sirpanib chiqish yo'nalishi; tanlanadigan qiymatlar: `'left'` (standart), `'right'`, `'top'`, `'bottom'`
- `render(body, close)`: mazmunni renderlash uchun qaytish funksiyasi; tozalash funksiyasini qaytarishi mumkin
- `onClose`: yopilganda ishga tushadigan qaytish funksiyasi

`{ open, close, toggle, isOpen, body, sync, unmount }` ni qaytaradi.
