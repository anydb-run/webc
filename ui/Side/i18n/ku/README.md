# Side – Panela Kêşana Kêlekê

Pêkhateya kêşana kêlekê ya bi şêwaza şûşeyî derdikeve, bi `ui/Scroll` ji bo skrolkirina virtual, girtina bi maskeyê, kurtahiya klavyeyê ya Esc û gestên şemitandinê yên mobîl ve hatî avakirin.

## Xalên girêdanê

Host û `render(body, close)` derbas bikin da ku drawerê biafirînin, paşê `open()` bang bikin da ku were nîşandan. `close()` drawerê veşêre û naverê diparêze; `onClose()` ya vebijarkî jî bi wê re tê pêkanîn. Ji bo rakirina herheyî, `unmount()` bang bikin; bi vî awayî fonksiyona paqijkirinê ya ku ji fonksiyona renderkirina naverê tê vegerandin jî tê pêkanîn.

## Bikaranîn

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'Naveroka kêşanê'
  item.onclick = close
  body.append(item)
})

side.open()
```

## Parametre

- `dom`: Konteynerê dêûbavê ku noka kêşanê lê tê girêdan
- `render(body, close)`: Fonksiyona vegerandinê ya nûnûskirina naverokê; dikare fonksiyonek paqijkirinê vegerîne
- `side`: Alîyê derketinê; vebijêrk: `'left'` (bixweber), `'right'`, `'top'`, `'bottom'`
- `onClose`: Fonksiyona vegerandinê ku dema girtinê tê xebitandin

Vegere `{ open, close, toggle, isOpen, body, sync, unmount }`.
