# Vloeibareglas-afrolkeuse

'n Met puur funksies aangepasde gevatte glas-swewende afrolkeuse-beheer wat dinamiese opdatering van opsieteks tydens uitvoering, skakeling met sleutelbordrigtingspyltjies en sluiting deur eksterne klikke ondersteun.

## Gebruikvoorbeeld

```js
const { setVal, getVal, setOpts, unmount } = Select(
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
- Gee `{ setVal, getVal, setOpts, unmount }` terug: waarde instel, waarde ophaal, opsies dinamies ververs en ontkoppel- en opruimfunksies
