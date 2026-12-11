# Dropdown-selector voor vloeibaar glas

Een op een pure functie gebaseerde zwevende dropdown-selector met matglas-effect, die dynamische updates van optieteksten tijdens runtime, navigatie met pijltjestoetsen en sluiten via externe klik ondersteunt.

## Gebruiksvoorbeeld

```js
const { setVal, getVal, setOpts, unmount } = Select(
  host,
  ['bun', 'npx', 'deno'],
  'bun',
  (val) => console.log(val)
)
```

## Parameters en retourwaarden

- `dom`: het hostnode waaraan het element wordt gemonteerd
- `opt_li`: de lijst met opties, ondersteunt een stringarray of een tweedimensionale array van `[value, label]`
- `val`: de standaard geselecteerde waarde
- `onChange(val)`: de callbackfunctie bij een wijziging van de geselecteerde optie
- Geeft `{ setVal, getVal, setOpts, unmount }` terug: functies voor het instellen en ophalen van waarden, het dynamisch verversen van opties en het opruimen bij verwijderen
