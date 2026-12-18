# Vloeibareglas-afrolkeuse

'n Met puur funksies aangepasde gevatte glas-swewende afrolkeuse-beheer wat dinamiese opdatering van opsieteks tydens uitvoering, skakeling met sleutelbordrigtingspyltjies en sluiting deur eksterne klikke ondersteun.

## Gebruikvoorbeeld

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

## Parameters en terugkeerwaardes

- `dom`: die gasheernodus waarop dit gemonteer word
- `opt_li`：lys van opsie-tuples `[[value, label, meta?], ...]`, `meta` is verswakte hulpteks regs, soos die aantal aartikels, met monospasiële syfers
- `val`: die verstekgekose waarde
- Opsienodes bevat `data-val` (waarde), `.OptTxt` (teks) en die opsionele `.OptMeta` (hulpteks), wat dit vergemaklik om na kloning volgens die DOM te rehigreer
- `onChange(val)`: terugroepfunksie wanneer die gekose opsie verander
- Gee `{ setVal, getVal, setOpts, unmount }` terug: waarde instel, waarde ophaal, opsies dinamies ververs en ontkoppel- en opruimfunksies
