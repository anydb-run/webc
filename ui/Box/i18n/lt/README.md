# Modalinis iššokantis langas (palaiko užtemdymą, uždarymo mygtuką ir uždarymą klavišu Esc)

Centrely išdėstytas modalus antplaukis su matinio stiklo efektu, palaikantis pasirinktinį kortelės turinį bei uždarymą paspaudus ant užsklandos arba `Esc` klavišu.

## Naudojimo pavyzdys

```js
const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'Pranešimo turinys')
  $add(card, title)
  return () => {}
})
```

## Parametrų aprašymas

- `render(card, boxClose)`: primontuoja iškylančiojo lango turinį ir gali grąžinti valymo uždaromąją funkciją
- `dom`: primontavimo tikslinis konteineris, pagal nutylėjimą naudojamas `$root()`
- papildoma klasės pavadinimo reikšmė, pridedama prie šakninio elemento `.Box` (pvz., `Wide` – plonas iššokantis langas)
- pranešimo grąžinamasis kvietimas po dialogo lango uždarymo
- `closable`: ar leidžia uždaryti paspaudus ant užsklandos, paspaudus uždarymo mygtuką arba paspaudus `Esc` klavišą; pagal nutylėjimą `true`
