# Side Panel Laci Sisi

Komponen laci sisi gelongsor keluar dengan simulasi kaca, dibina dengan tatalan maya `ui/Scroll`, penutupan topeng, kekunci pintas Esc, serta gestur leret untuk penutupan pada peranti mudah alih.

## Penggunaan

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, 'left', (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'Kandungan laci'
  item.onclick = close
  body.append(item)
})

side.open()
```

## Parameter

- `dom`: bekas induk untuk melampirkan nod laci
- `side`: arah gelongsor keluar, pilihan termasuk `'left'` (lalai), `'right'`, `'top'`, `'bottom'`
- `render(body, close)`: fungsi balik untuk merender kandungan, boleh mengembalikan fungsi pembersihan
- `onClose`: fungsi balik yang dicetuskan semasa penutupan

Memulangkan `{ open, close, toggle, isOpen, body, sync, unmount }`.
