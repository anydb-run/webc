# Asinhrono moduļu piesaiste un atkārtota ielādes ielādētājs

Tīrs JS asinhronās smiltakšas ielādes rīks; ielādes laikā tas automātiski parāda tīra CSS [Load](../Load/) ielādes animāciju, apstrādā dinamiskās `import()` konkurences atcelšanu, kļūdu uztveršanu un atkārtotas mēģināšanas pogas atveidi, bet atinstalēšanas laikā automātiski atbrīvo apakšmoduļu dzīvesciklu resursus.

## Lietošanas piemērs

```js
import lazyMount from './ui/lazyMount/_.js'

const unmount = lazyMount(
  demo_box,
  () => import('./demo.js'),
  () => {},
  () => 'Ielāde neizdevās, noklikšķiniet, lai mēģinātu vēlreiz'
)
```

## Parametri un atgrieztās vērtības

- `host`: piesaistes konteinera mezgls
- `loader`: moduļa ielādes funkcija, kas atgriež Promise `() => import(...)`, tai pēc noklusējuma jāeksportē `(dom) => unmount`
- `onReady`: opcionāla pabeigšanas apstrāde (tiek izsaukta pēc sekmīgas piesaistes vai atkārtota mēģinājuma pogas atveidošanas)
- `errTextGet`: opcionāla kļūdas teksta nolasīšanas funkcija `() => string`
- Atgriež `unmount()` tīrīšanas funkciju, kas pārtrauc nepabeigtu ielādi un atinstalē jau piesaistīto apakšskatu
