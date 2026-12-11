# Side Sivulaatikko-paneeli

Lasimainen, ulos liukuva sivulaatikko-komponentti, jossa on sisäänrakennettu `ui/Scroll`-virtuaalinen vieritys, peitetyöntö sulkemista varten, Esc-pikanäppäin sekä mobiililaitteiden pyyhkäisyliikkeellä tapahtuva sulkeminen.

## Käyttö

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, 'left', (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'Laatikon sisältö'
  item.onclick = close
  body.append(item)
})

side.open()
```

## Parametrit

- `dom`: laatikon solmun vanhempi säiliö, johon se kiinnitetään
- `side`: ulosliukusuunta, valinnat: `'left'` (oletus), `'right'`, `'top'`, `'bottom'`
- `render(body, close)`: sisällön renderöintikutsu, joka voi palauttaa siivousfunktion
- `onClose`: sulkeutumisen yhteydessä käynnistyvä kutsu

Palauttaa `{ open, close, toggle, isOpen, body, sync, unmount }`.
