# Liggewig inheemse aftrekkieser

’n Liggewig aftrekbeheer wat ’n deursigtige inheemse `select` met ’n neutrale, glasagtige etiket oorlê, en die inheemse opspringervaring op beide rekenaar en mobiel behou.

## Gebruikvoorbeeld

```js
const [setVal, getVal, unmount] = Select(
  host,
  ['bun', 'npx', 'deno'],
  'bun',
  (val) => console.log(val)
)
```

## Parameters en terugkeerwaardes

- `dom`: die gasheernodus waarop dit gemonteer word
- `opt_li`: die lys van opsies; ondersteun ’n skikking van stringe of ’n tweedimensionele skikking soos `[value, label]`
- `val`: die verstekgekose waarde
- `onChange(val)`: terugroepfunksie wanneer die gekose opsie verander
- Gee `[setVal, getVal, unmount]` terug: funksies om die waarde te stel, die waarde op te haal en te ontkoppel en op te ruim.
