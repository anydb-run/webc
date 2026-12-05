# Component de canvi de pestanyes (admet panells opcionals i persistència local)

Component de barra de pestanyes multiplataforma, que admet el canvi entre pestanyes de navegació pura i vistes de pestanyes amb panells de contingut.

## Exemple d'ús

```js
import Tab from './Tab/_.js'
import { $txt } from '@webc.site/web'

const [setVal, unmount] = Tab(
  container,
  [
    ['bun', 'bun', (panel) => $txt(panel, 'bun x @webc.site/cli add Copy')],
    ['npx', 'npx', (panel) => $txt(panel, 'npx @webc.site/cli add Copy')]
  ],
  'bun',
  (val) => console.log('tab:', val),
  'my_pm_tab'
)
```

## Paràmetres i valors de retorn

- `dom`: node amfitrió de muntatge
- `item_li`: matriu de configuració de les pestanyes `[[val, label, renderPanel?], ...]`, on `label` admet una cadena de text o una funció
- `active_val`: valor de l'element seleccionat per defecte
- `onChange(val)`: callback de canvi de l'element seleccionat
- `store_key`: clau opcional de persistència a `localStorage`
- retorna `[setVal, unmount]`: funció de commutació activa i funció de neteja
