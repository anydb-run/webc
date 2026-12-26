# Side šoninių stalčių skydelis

Stiklo imitacijos išslystantis šoninių stalčių komponentas, su įterptu `ui/Scroll` virtualiu slinkimu, užtemdymo sluoksniu uždarymui, „Esc" spartuoju klavišu ir uždarymo perbraukimo gestu mobiliesiems įrenginiams.

## Integravimo pagrindai

Perduokite priglobą ir `render(body, close)` funkciją norėdami sukurti stalčių, tada iškvieskite `open()` jį parodyti. `close()` paslepia stalčių, išsaugodamas turinį, o neprivalomas `onClose()` tuo pačiu metu vykdomas. Norėdami jį visiškai pašalinti, iškvieskite `unmount()` – kartu bus atlikta ir turinio atvaizdavimo funkcijos grąžinta valymo logika.

## Naudojimas

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'Stalčiaus turinys'
  item.onclick = close
  body.append(item)
})

side.open()
```

## Parametrai

- `dom`: tėvinis konteineris, prie kurio tvirtinamas stalčiaus mazgas
- `render(body, close)`: turinio atvaizdavimo grąžinamasis kvietimas, gali grąžinti valymo funkciją
- `side`: išslydimo kryptis, galimos reikšmės: `'left'` (numatytoji), `'right'`, `'top'`, `'bottom'`
- `onClose`: uždarymo metu suaktyvinamas grąžinamasis kvietimas

Grąžina `{ open, close, toggle, isOpen, body, sync, unmount }`.
