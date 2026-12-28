# Side Panel Laci Sisi

Komponen laci sisi gelongsor keluar dengan simulasi kaca, dibina dengan tatalan maya `ui/Scroll`, penutupan topeng, kekunci pintas Esc, serta gestur leret untuk penutupan pada peranti mudah alih.

## Titik utama sambungan

Hantar hos dan `render(body, close)` untuk mencipta laci, kemudian panggil `open()` untuk memaparkannya. `close()` menyembunyikan laci sambil mengekalkan kandungannya, dan `onClose()` pilihan akan dilaksanakan serentak. Untuk membuang secara kekal, panggil `unmount()`, yang juga akan melaksanakan logik pembersihan yang dikembalikan oleh fungsi pemaparan kandungan.

## Penggunaan

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'Kandungan laci'
  item.onclick = close
  body.append(item)
})

side.open()
```

## Parameter

- `dom`: bekas induk untuk melampirkan nod laci
- `render(body, close)`: fungsi balik untuk merender kandungan, boleh mengembalikan fungsi pembersihan
- `side`: arah gelongsor keluar, pilihan termasuk `'left'` (lalai), `'right'`, `'top'`, `'bottom'`
- `onClose`: fungsi balik yang dicetuskan semasa penutupan

Memulangkan `{ open, close, toggle, isOpen, body, sync, unmount }`.
