# Modale pop-upvenster (ondersteun dekmantel, sluitknop en sluit met Esc)

'n Sentreerde matglas-modale oortjieslaag wat pasgemaakte kaartinhoud, klik op die masker en sluiting met die `Esc`-kortpad ondersteun.

## Gebruiksvoorbeeld

```js
const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'Wysigingsinhoud')
  $add(card, title)
  return () => {}
})
```

## Parameterverduideliking

- `render(card, boxClose)`：koppel die pop-upinhoud en kan ’n opruimingsfunksie teruggee
- `dom`：die teikenvat waarvoor die inhoud gekoppel word; gebruik standaard `$root()`
- `cls`：bykomende klassenaam wat by die wortelknooppunt `.Box` gevoeg word (byvoorbeeld `Wide` vir ’n breë pop-up)
- `onClose`：’n terugroepfunksie wat ná die pop-up se sluiting uitgevoer word
- `closable`: Of die masker, sluitknoppie en `Esc`-sluiting toegelaat word; standaard `true`
