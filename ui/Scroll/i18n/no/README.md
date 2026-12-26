# Lettvektsbeholder for virtuelt overleggsrullefelt

Skjul det opprinnelige rullefeltet og tegn flytende dra-og-slipp-glidere langs både den horisontale og vertikale aksen.

## Viktige tilkoblingspunkter

Gi først vertselementet en rullbar høyde eller bredde, og knytt deretter underinnholdet til den returnerte `inner`. Når innhold settes inn eller slettes asynkront, eller når elementet går fra skjult til synlig, kalles `sync()` for å oppdatere rullefeltet. Ved avmontering ryddes underinnholdet først, deretter kalles `unmount()`.

## Brukseksempel

```js
const [inner, sync, unmount] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Parametere og returverdier

- `dom`: Ytre vertsnod med fast høyde eller fast bredde
- `axis`: Rulletretning, `'v'` (vertikal) eller `'h'` (horisontal)
- `cls` angir tilleggsstilklasser. For vertikale lister med variabel høyde, f.eks. nedtrekksmenyer, kan du bruke `Scroll(container, 'v', 'Fit')` og sette `max-height` på rullekomponentens rotknute `.Scroll.V.Fit`. Ved lite innhold krymper høyden med innholdet; overskrives grensen, reserveres det automatisk plass til rullefeltet.
- Returnerer `[inner, sync, unmount]`: innholdskontainer, funksjon for å beregne størrelse på nytt og destruksjonsfunksjon
- Når du trenger å lytte til rulling, posisjonering eller tilbakestilling, bruker du den navngitte eksporten `scrollView(inner)` for å få den faktiske rulleknuten.
