# Side – Panela Kêşana Kêlekê

Pêkhateya kêşana kêlekê ya bi şêwaza şûşeyî derdikeve, bi `ui/Scroll` ji bo skrolkirina virtual, girtina bi maskeyê, kurtahiya klavyeyê ya Esc û gestên şemitandinê yên mobîl ve hatî avakirin.

## Bikaranîn

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, 'left', (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'Naveroka kêşanê'
  item.onclick = close
  body.append(item)
})

side.open()
```

## Parametre

- `dom`: Konteynerê dêûbavê ku noka kêşanê lê tê girêdan
- `side`: Alîyê derketinê; vebijêrk: `'left'` (bixweber), `'right'`, `'top'`, `'bottom'`
- `render(body, close)`: Fonksiyona vegerandinê ya nûnûskirina naverokê; dikare fonksiyonek paqijkirinê vegerîne
- `onClose`: Fonksiyona vegerandinê ku dema girtinê tê xebitandin

Vegere `{ open, close, toggle, isOpen, body, sync, unmount }`.
