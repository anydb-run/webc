# Composant de commutation d'onglets (prise en charge de panneaux optionnels et de persistance locale)

Composant de barre d'onglets multiplateforme, prenant en charge la commutation d'onglets de navigation pure ainsi que les vues à onglets avec panneaux de contenu.

## Exemple d'utilisation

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

## Paramètres et valeur de retour

- `dom` : nœud hôte de montage
- `item_li` : tableau de configuration des onglets `[[val, label, renderPanel?], ...]`, où `label` accepte une chaîne de caractères ou une fonction
- `active_val` : valeur de l'élément sélectionné par défaut
- `onChange(val)` : fonction de rappel sur changement de l'élément sélectionné
- `store_key` : nom de clé de persistance `localStorage` facultatif
- Renvoie `[setVal, unmount]` : fonction de commutation explicite et fonction de nettoyage
