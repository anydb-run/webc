# Lettvektsbeholder for virtuelt overleggsrullefelt

Skjul det opprinnelige rullefeltet og tegn flytende dra-og-slipp-glidere langs både den horisontale og vertikale aksen.

## Brukseksempel

```js
const [inner, sync, unmount] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Parametere og returverdier

- `dom`: Ytre vertsnod med fast høyde eller fast bredde
- `axis`: Rulletretning, `'v'` (vertikal) eller `'h'` (horisontal)
- `cls`: Ekstra stilklasse
- Returnerer `[inner, sync, unmount]`: innholdskontainer, funksjon for å beregne størrelse på nytt og destruksjonsfunksjon
