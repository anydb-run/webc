# Nedtrekksveljar i flytande glas

Skreddarsydd nedtrekksveljar i frostglas som svøvar over innhaldet, med støtte for dynamisk oppdatering av valtekst ved køyring, navigering med piltastane og lukking ved klikk utanfor.

## Bruksempel

```js
const { setVal, getVal, setOpts, unmount } = Select(
  host,
  ['bun', 'npx', 'deno'],
  'bun',
  (val) => console.log(val)
)
```

## Parametrar og returverdiar

- `dom`: Vertsnoden som skal festast
- `opt_li`: Liste over alternativ, støttar anten strengmatrise eller todimensjonal matrise med `[value, label]`
- `val`: Verdien som er valt som standard
- `onChange(val)`: Tilbakekallfunksjon ved endring av alternativ
- Returnerer `{ setVal, getVal, setOpts, unmount }`: funksjonar for å setje og hente verdi, oppdatere val dynamisk og opprydde ved avmontering
