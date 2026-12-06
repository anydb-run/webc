# Vieglsvara natīvais nolaižamās izvēles komponents

Viegls nolaižamās izvēles komponents, kas izmanto caurspīdīgu natīvo `select` ar uzklātu neitrāla stikla faktūras etiķeti un nodrošina natīvu uznirstošās izvēles pieredzi gan darbvirsmas, gan mobilajās ierīcēs.

## Lietošanas piemērs

```js
const [setVal, getVal, unmount] = Select(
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
- Atgriež `[setVal, getVal, unmount]`: vērtības iestatīšanas, vērtības iegūšanas un atinstalēšanas tīrīšanas funkcijas
