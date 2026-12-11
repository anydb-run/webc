# Side Panel laci samping

Komponen laci samping glassmorphism yang meluncur keluar, dilengkapi `ui/Scroll` bawaan untuk pengguliran virtual, penutupan melalui overlay, pintasan Esc, serta gestur geser untuk menutup di perangkat seluler.

## Penggunaan

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, 'left', (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'Isi laci'
  item.onclick = close
  body.append(item)
})

side.open()
```

## Parameter

- `dom`: Kontainer induk untuk memasang node laci
- `side`: Arah luncuran, dapat berupa `'left'` (default), `'right'`, `'top'`, `'bottom'`
- `render(body, close)`: Callback perenderan konten, dapat mengembalikan fungsi pembersihan
- `onClose`: Callback yang dipicu saat ditutup

Mengembalikan `{ open, close, toggle, isOpen, body, sync, unmount }`.
