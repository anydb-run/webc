# Modaal pop-upvenster (ondersteunt overlay, sluitknop en sluiten met Esc)

Een gecentreerde modale zweeflaag met matglas-effect, die aangepaste kaartinhoud, klikken op de overlay en sluiten via de `Esc`-sneltoets ondersteunt.

## Gebruiksvoorbeeld

```js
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
- `closable`: Geeft aan of sluiten via de overlay, de sluitknop en de `Esc`-toets is toegestaan, standaard `true`
