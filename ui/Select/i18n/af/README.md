# Vloeibareglas-afrolkeuse

'n Met puur funksies aangepasde gevatte glas-swewende afrolkeuse-beheer wat dinamiese opdatering van opsieteks tydens uitvoering, skakeling met sleutelbordrigtingspyltjies en sluiting deur eksterne klikke ondersteun.

## Toegangspunte

Stel 'n item voor as `[value, label, meta?]`. Wanneer die gebruiker 'n keuse maak, word `onChange(value)` geaktiveer. Wanneer die program `setVal(value)` aanroep, word die waarde standaard stilweg bygewerk; indien 'n sinchroniese kennisgewing nodig is, gebruik `setVal(value, true)`. `init(opt_li, val?)` werk die opsies en die geselekteerde waarde sinchronies by. Indien die waarde weggelaat word, bly 'n steeds geldige keuse behoue; andersins word die eerste item geselekteer. Roep `unmount()` aan wanneer ontkoppel word.

## Gebruikvoorbeeld

```js
const { init, setVal, getVal, unmount } = Select(host, onChange)
init([
  ['bun', 'bun'],
  ['npx', 'npx'],
  ['deno', 'deno']
], 'bun')
```

## Parameters en terugkeerwaardes

- `dom`: die gasheernodus waarop dit gemonteer word
- `opt_li`：lys van opsie-tuples `[[value, label, meta?], ...]`, `meta` is verswakte hulpteks regs, soos die aantal aartikels, met monospasiële syfers
- `val`: die verstekgekose waarde
- Opsienodes bevat `data-val` (waarde), `.OptTxt` (teks) en die opsionele `.OptMeta` (hulpteks), wat dit vergemaklik om na kloning volgens die DOM te rehigreer
- `onChange(val)`: terugroepfunksie wanneer die gekose opsie verander
- `Select(dom, onChange?)` gee `{ init, setVal, getVal, unmount }` terug. `getVal()` lees die huidige waarde, en `init` aktiveer nie `onChange` nie.
