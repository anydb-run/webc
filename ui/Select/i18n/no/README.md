# Lettvekta, nativ nedtrekksvelger

En lettvekta nedtrekkskontroll som bruker en gjennomsiktig, nativ `select` med et nøytralt, glassaktig etikettlag oppå, og som gir en nativ popup-opplevelse både på skrivebord og mobil.

## Brukseksempel

```js
const [setVal, getVal, unmount] = Select(
  host,
  ['bun', 'npx', 'deno'],
  'bun',
  (val) => console.log(val)
)
```

## Parametere og returverdier

- `dom`: Vertsnoden som kontrollen monteres på
- `opt_li`: Alternativliste, støtter en strengmatrise eller en todimensjonal matrise med `[value, label]`
- `val`: Forhåndsvalgt verdi
- `onChange(val)`: Tilbakeringing ved endring av valg
- Returnerer `[setVal, getVal, unmount]`: Funksjoner for å sette verdi, hente verdi og avmontere/rydde opp
