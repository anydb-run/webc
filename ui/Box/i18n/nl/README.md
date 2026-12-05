# Modaal pop-upvenster (ondersteunt overlay, sluitknop en sluiten met Esc)

Een modaal zwevend paneel met wazig glas-effect voor centrering, ondersteunt aangepaste kaartinhoud en een callback voor het sluiten.

## Gebruiksvoorbeeld

```js
import Box from './Box/_.js'
import { $add, $div, $txt } from '@webc.site/web'

const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'Tipinhoud')
  $add(card, title)
  return () => {}
})
```

## Parameterbeschrijving

- `render(card, boxClose)`：koppelt de pop-upinhoud en kan een cleanup-closure retourneren
- `dom`：het doelcontainer waaraan wordt gekoppeld, standaard wordt `$root()` gebruikt
- `cls`：extra klassennaam die wordt toegevoegd aan het rootelement `.Box` (bijv. `Wide` voor een brede pop-up)
- `onClose`：callback die wordt uitgevoerd nadat de pop-up is gesloten
- `closable`：bepaalt of sluiten via de overlay, de knop rechtsboven en de `Esc`-toets is toegestaan, standaard `true`
