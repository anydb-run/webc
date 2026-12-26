# Šķidra stikla nolaižamā izvēlnes izvēlētājs

Ar tīru funkciju pielāgots miglotā stikla peldošais nolaižamās izvēlnes vadības elements, kas atbalsta opciju teksta dinamisku atjaunināšanu darbības laikā, pārslēgšanos ar tastatūras virzienu taustiņiem un aizvēršanos, noklikšķinot ārpus tā.

## Pievienošanas pamatprincipi

Katru elementu attēlo ar `[value, label, meta?]`. Pēc lietotāja izvēles tiek izsaukts `onChange(value)`. Programma izsauc `setVal(value)` — pēc noklusējuma notiek kluss atjauninājums; ja nepieciešams sinhroni paziņot, jānorāda `setVal(value, true)`. `init(opt_li, val?)` sinhroni atjaunina opcijas un izvēlēto vērtību. Ja vērtība tiek izlaista, saglabājas joprojām derīgā izvēle; pretējā gadījumā tiek izvēlēts pirmais elements. Atinstalēšanas laikā izsauciet `unmount()`.

## Lietošanas piemērs

```js
const { init, setVal, getVal, unmount } = Select(host, onChange)
init([
  ['bun', 'bun'],
  ['npx', 'npx'],
  ['deno', 'deno']
], 'bun')
```

## Parametri un atgriežamās vērtības

- `dom`: piemontēšanas saimniekmezgls
- `opt_li`: izvēļu tuple saraksts `[[value, label, meta?], ...]`, kur `meta` ir labajā pusē vājināts palīgteksts, piemēram, nodaļu skaits, ar vienplata cipariem
- `val`: noklusējuma atlasītā vērtība
- izvēles mezgliem ir `data-val` (vērtība), `.OptTxt` (teksts) un opcionāls `.OptMeta` (palīgteksts), lai pēc klonēšanas tos varētu atkārtoti hidrēt, balstoties uz DOM
- `onChange(val)`: opcijas maiņas atgriezeniskā saite
- `Select(dom, onChange?)` atgriež `{ init, setVal, getVal, unmount }`. `getVal()` nolasī pašreizējo vērtību, bet `init` neizraisa `onChange`.
