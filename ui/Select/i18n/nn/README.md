# Nedtrekksveljar i flytande glas

Skreddarsydd nedtrekksveljar i frostglas som svøvar over innhaldet, med støtte for dynamisk oppdatering av valtekst ved køyring, navigering med piltastane og lukking ved klikk utanfor.

## Viktige punkt ved integrering

Bruk `[value, label, meta?]` for å representere eitt element. Når brukaren vel, blir `onChange(value)` utløyst. Programmet kallar `setVal(value)` for standard stillsam oppdatering; dersom synkron melding er nødvendig, send `setVal(value, true)`. `init(opt_li, val?)` oppdaterer alternativ og vald verdi synkront. Dersom verdien utelatast, blir eit framleis gyldig val bevart; elles blir det første alternativet valt. Ved avmontering kallast `unmount()`.

## Bruksempel

```js
const { init, setVal, getVal, unmount } = Select(host, onChange)
init([
  ['bun', 'bun'],
  ['npx', 'npx'],
  ['deno', 'deno']
], 'bun')
```

## Parametrar og returverdiar

- `dom`: Vertsnoden som skal festast
- `opt_li`：liste over valgtuplar `[[value, label, meta?], ...]`, der `meta` er svakt framheva hjelpetekst til høgre, til dømes kapittelantal, i monospiserte siffer
- `val`: Verdien som er valt som standard
- Valgnodane har `data-val` (verdi), `.OptTxt` (tekst) og valfri `.OptMeta` (hjelpetekst), for lett rehydrering frå DOM-et etter kloning
- `onChange(val)`: Tilbakekallfunksjon ved endring av alternativ
- `Select(dom, onChange?)` returnerer `{ init, setVal, getVal, unmount }`. `getVal()` les den gjeldande verdien, og `init` utløyser ikkje `onChange`.
