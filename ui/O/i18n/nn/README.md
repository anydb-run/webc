# Undertittel for blå ringseksjon

Ein lettvektskapitteloverskrift merka med eit tomt blått ringmerke i fargen `#0071e3`, som støttar at ein kan feste tilleggskontrollspaltar på høgre side.

## Bruksempel

```js
const [setTitle, unmount] = O(section_el, 'Komponentdokumentasjon')
```

## Parametrar og returverdi

- `dom`: Vertsnoden for festinga
- `title`: Overskriftsteksten
- `rightRender(extra)`: Valfri renderingsfunksjon for høgrespalta, som kan returnere ein oppryddingsfunksjon
- Returnerer `[setTitle, unmount]`: ein funksjon for å oppdatere overskrifta og ein oppryddingsfunksjon ved avmontering
