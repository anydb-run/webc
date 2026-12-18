# Dropdown-selector voor vloeibaar glas

Een op een pure functie gebaseerde zwevende dropdown-selector met matglas-effect, die dynamische updates van optieteksten tijdens runtime, navigatie met pijltjestoetsen en sluiten via externe klik ondersteunt.

## Gebruiksvoorbeeld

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

## Parameters en retourwaarden

- `dom`: het hostnode waaraan het element wordt gemonteerd
- `opt_li`: lijst van optietupels `[[value, label, meta?], ...]`, waarbij `meta` de vervaagde hulptekst rechts is, zoals het aantal delen, weergegeven met monospace-cijfers
- `val`: de standaard geselecteerde waarde
- Optieknooppunten bevatten `data-val` (waarde), `.OptTxt` (tekst) en optioneel `.OptMeta` (hulptekst), zodat ze na klonen opnieuw via de DOM kunnen worden gehydrateerd
- `onChange(val)`: de callbackfunctie bij een wijziging van de geselecteerde optie
- Geeft `{ setVal, getVal, setOpts, unmount }` terug: functies voor het instellen en ophalen van waarden, het dynamisch verversen van opties en het opruimen bij verwijderen
