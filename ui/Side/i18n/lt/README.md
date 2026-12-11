# Side šoninių stalčių skydelis

Stiklo imitacijos išslystantis šoninių stalčių komponentas, su įterptu `ui/Scroll` virtualiu slinkimu, užtemdymo sluoksniu uždarymui, „Esc" spartuoju klavišu ir uždarymo perbraukimo gestu mobiliesiems įrenginiams.

## Naudojimas

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, 'left', (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'Stalčiaus turinys'
  item.onclick = close
  body.append(item)
})

side.open()
```

## Parametrai

- `dom`: tėvinis konteineris, prie kurio tvirtinamas stalčiaus mazgas
- `side`: išslydimo kryptis, galimos reikšmės: `'left'` (numatytoji), `'right'`, `'top'`, `'bottom'`
- `render(body, close)`: turinio atvaizdavimo grąžinamasis kvietimas, gali grąžinti valymo funkciją
- `onClose`: uždarymo metu suaktyvinamas grąžinamasis kvietimas

Grąžina `{ open, close, toggle, isOpen, body, sync, unmount }`.
