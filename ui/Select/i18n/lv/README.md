# Šķidra stikla nolaižamā izvēlnes izvēlētājs

Ar tīru funkciju pielāgots miglotā stikla peldošais nolaižamās izvēlnes vadības elements, kas atbalsta opciju teksta dinamisku atjaunināšanu darbības laikā, pārslēgšanos ar tastatūras virzienu taustiņiem un aizvēršanos, noklikšķinot ārpus tā.

## Lietošanas piemērs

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

## Parametri un atgriežamās vērtības

- `dom`: piemontēšanas saimniekmezgls
- `opt_li`: izvēļu tuple saraksts `[[value, label, meta?], ...]`, kur `meta` ir labajā pusē vājināts palīgteksts, piemēram, nodaļu skaits, ar vienplata cipariem
- `val`: noklusējuma atlasītā vērtība
- izvēles mezgliem ir `data-val` (vērtība), `.OptTxt` (teksts) un opcionāls `.OptMeta` (palīgteksts), lai pēc klonēšanas tos varētu atkārtoti hidrēt, balstoties uz DOM
- `onChange(val)`: opcijas maiņas atgriezeniskā saite
- Atgriež `{ setVal, getVal, setOpts, unmount }`: funkcijas vērtības iestatīšanai, vērtības iegūšanai, opciju dinamiskai atjaunināšanai un elementa atinstalēšanai un tīrīšanai
