# Modalt popupvindu (støtter overlay, lukkeknapp og lukking med Esc)

Sentrert modalt overlay i matglass, som støtter tilpasset kortinnhold, lukking ved klikk på overlay og Esc-nøkkel.

## Brukseksempel

```js
const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'Meldingsinnhold')
  $add(card, title)
  return () => {}
})
```

## Parameterbeskrivelse

- `render(card, boxClose)`: Monterer popupinnholdet og kan returnere en oppryddingsfunksjon
- `dom`: Målcontaineren for montering, standard er `$root()`
- `cls`: Ekstra klasser som legges til rotknuten `.Box` (f.eks. `Wide` for et bredt popupvindu)
- `onClose`: Callback som utløses etter at popupvinduet lukkes
- `closable`: Om klikk på overlay, lukkeknapp og Esc-tast er tillatt for å lukke. Standardverdi: `true`
