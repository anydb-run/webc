# Side Stranski predalniški panel

Komponenta stranskega predalnika v slogu glassmorphism, ki se izvleče stran; vgrajeno ima virtualno pomikanje prek `ui/Scroll`, zapiranje z masko, bližnjico tipke Esc ter zapiranje z drsnim gibanjem na mobilnih napravah.

## Ključne točke povezave

Posredujte gostitelja in `render(body, close)` za ustvaritev predala, nato pokličite `open()` za prikaz. `close()` skrije predal in ohrani vsebino, po želji pa se ob tem izvede `onClose()`. Za trajno odstranitev pokličite `unmount()`, ki hkrati izvede tudi logiko čiščenja, ki jo vrne funkcija za upodabljanje vsebine.

## Uporaba

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'Vsebina predalnika'
  item.onclick = close
  body.append(item)
})

side.open()
```

## Parametri

- `dom`: starševski vsebnik, v katerega se pritrdi vozlišče predalnika
- `render(body, close)`: povratna klica za izris vsebine; lahko vrne funkcijo za čiščenje
- `side`: smer izvleka, možne vrednosti so `'left'` (privzeto), `'right'`, `'top'`, `'bottom'`
- `onClose`: povratna klica, ki se sproži ob zaprtju

Vrne `{ open, close, toggle, isOpen, body, sync, unmount }`.
