# Nedtrekksveljar i flytande glas

Skreddarsydd nedtrekksveljar i frostglas som svøvar over innhaldet, med støtte for dynamisk oppdatering av valtekst ved køyring, navigering med piltastane og lukking ved klikk utanfor.

## Bruksempel

```js
const { setVal, getVal, setOpts, unmount } = Select(
  host,
  [
    ['bun', 'bun'],
    ['npx', 'npx'],
    ['deno', 'deno']
  ],
  'bun',
  (val) => console.log(val)
)
```

## Parametrar og returverdiar

- `dom`: Vertsnoden som skal festast
- `opt_li`：liste over valgtuplar `[[value, label, meta?], ...]`, der `meta` er svakt framheva hjelpetekst til høgre, til dømes kapittelantal, i monospiserte siffer
- `val`: Verdien som er valt som standard
- Valgnodane har `data-val` (verdi), `.OptTxt` (tekst) og valfri `.OptMeta` (hjelpetekst), for lett rehydrering frå DOM-et etter kloning
- `onChange(val)`: Tilbakekallfunksjon ved endring av alternativ
- Returnerer `{ setVal, getVal, setOpts, unmount }`: funksjonar for å setje og hente verdi, oppdatere val dynamisk og opprydde ved avmontering
