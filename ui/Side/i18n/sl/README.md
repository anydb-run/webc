# Side Stranski predalniški panel

Komponenta stranskega predalnika v slogu glassmorphism, ki se izvleče stran; vgrajeno ima virtualno pomikanje prek `ui/Scroll`, zapiranje z masko, bližnjico tipke Esc ter zapiranje z drsnim gibanjem na mobilnih napravah.

## Uporaba

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, 'left', (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'Vsebina predalnika'
  item.onclick = close
  body.append(item)
})

side.open()
```

## Parametri

- `dom`: starševski vsebnik, v katerega se pritrdi vozlišče predalnika
- `side`: smer izvleka, možne vrednosti so `'left'` (privzeto), `'right'`, `'top'`, `'bottom'`
- `render(body, close)`: povratna klica za izris vsebine; lahko vrne funkcijo za čiščenje
- `onClose`: povratna klica, ki se sproži ob zaprtju

Vrne `{ open, close, toggle, isOpen, body, sync, unmount }`.
