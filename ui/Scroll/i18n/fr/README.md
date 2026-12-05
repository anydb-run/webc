# Conteneur léger de barre de défilement virtuelle superposée sur les deux axes

Masque la barre de défilement native et dessine des poignées flottantes et glissables sur les axes vertical et horizontal, compatible avec `scroll-view` sur Web et Lynx.

## Exemple d'utilisation

```js
import Scroll from './Scroll/_.js'
import { $add, $div } from '@webc.site/web'

const [inner, unmount, sync] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Paramètres et valeurs de retour

- `dom` : nœud hôte externe de hauteur ou largeur fixe
- `axis` : direction du défilement, `'v'` (vertical) ou `'h'` (horizontal)
- `cls` : classe de style supplémentaire
- Retourne `[inner, unmount, sync]` : conteneur de contenu, fonction de destruction et fonction de recalcul des dimensions
