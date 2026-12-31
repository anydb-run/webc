# Side Sivulaatikko-paneeli

Lasimainen, ulos liukuva sivulaatikko-komponentti, jossa on sisäänrakennettu `ui/Scroll`-virtuaalinen vieritys, peitetyöntö sulkemista varten, Esc-pikanäppäin sekä mobiililaitteiden pyyhkäisyliikkeellä tapahtuva sulkeminen.

## Yhdistämisen avainkohdat

Välitä isäntä ja `render(body, close)` luodaksesi liukuvalikon, ja kutsu `open()` näyttääksesi sen. `close()` piilottaa liukuvalikon mutta säilyttää sen sisällön, ja valinnainen `onClose()` suoritetaan sen yhteydessä. Pysyvään poistoon kutsu `unmount()`, jolloin myös sisällön renderöintifunktion palauttama siivouslogiikka suoritetaan.

## Käyttö

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'Laatikon sisältö'
  item.onclick = close
  body.append(item)
})

side.open()
```

## Parametrit

- `dom`: laatikon solmun vanhempi säiliö, johon se kiinnitetään
- `render(body, close)`: sisällön renderöintikutsu, joka voi palauttaa siivousfunktion
- `side`: ulosliukusuunta, valinnat: `'left'` (oletus), `'right'`, `'top'`, `'bottom'`
- `onClose`: sulkeutumisen yhteydessä käynnistyvä kutsu

Palauttaa `{ open, close, toggle, isOpen, body, sync, unmount }`.
