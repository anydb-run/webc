# Šķidra stikla nolaižamā izvēlnes izvēlētājs

Ar tīru funkciju pielāgots miglotā stikla peldošais nolaižamās izvēlnes vadības elements, kas atbalsta opciju teksta dinamisku atjaunināšanu darbības laikā, pārslēgšanos ar tastatūras virzienu taustiņiem un aizvēršanos, noklikšķinot ārpus tā.

## Lietošanas piemērs

```js
const { setVal, getVal, setOpts, unmount } = Select(
  host,
  ['bun', 'npx', 'deno'],
  'bun',
  (val) => console.log(val)
)
```

## Parametri un atgriežamās vērtības

- `dom`: piemontēšanas saimniekmezgls
- `opt_li`: opciju saraksts; atbalsta virkņu masīvu vai divdimensiju masīvu `[value, label]`
- `val`: noklusējuma atlasītā vērtība
- `onChange(val)`: opcijas maiņas atgriezeniskā saite
- Atgriež `{ setVal, getVal, setOpts, unmount }`: funkcijas vērtības iestatīšanai, vērtības iegūšanai, opciju dinamiskai atjaunināšanai un elementa atinstalēšanai un tīrīšanai
