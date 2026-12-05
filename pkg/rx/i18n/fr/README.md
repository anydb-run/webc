# @webc.site/rx

Une bibliothèque légère de primitives réactives conçue pour les composants fonctionnels, qui renvoie des tableaux plutôt que des instances de classes.

Elle propose un conteneur d'état mutable `val`, des valeurs dérivées multi-sources `calc` et une liaison d'effets secondaires `bind` ; l'ensemble ne compte que 30 lignes et ne dépend d'aucune dépendance externe.

## Utilisation

Exemple tiré de [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rx/examples/basic.js) :

```js
import { bind, calc, val } from '@webc.site/rx'

// Créez une valeur réactive [fonction de lecture, fonction d'écriture, fonction d'abonnement] ainsi qu'une valeur calculée dérivée.
const [count, countSet, countSub] = val(1),
  [doubled, stopCalc, doubledSub] = calc(
    [[count, countSet, countSub]],
    (n) => n * 2
  ),
  unBind = bind([doubled, stopCalc, doubledSub], (v) =>
    console.log('doubled:', v)
  )

// La mise à jour de l'état source déclenche automatiquement le recalcul des dérivés et les rappels liés.
countSet(3)

// Nettoyez les liaisons d'effets secondaires et les écouteurs dérivés.
unBind()
stopCalc()
```

## API

### val

`val(init)` crée un conteneur d'état et renvoie un triplet `[get, set, sub]` :

- `get()` : lit la valeur actuelle de l'état.
- `set(next)` : compare les valeurs via `Object.is` pour éviter les mises à jour redondantes ; en cas de changement, elle notifie tous les abonnés et renvoie la nouvelle valeur.
- `sub(fn)` : enregistre un rappel de changement `fn(cur)` et renvoie une fonction de désabonnement `() => boolean`.

### calc

`calc(dep_li, fn)` dérive une valeur réactive en lecture seule à partir d'un tableau de sources dépendantes, et renvoie un triplet `[get, stop, sub]` :

- `dep_li` : liste des états dépendants, chaque élément étant une source réactive au format `[get, ..., sub]`.
- `fn(...values)` : fonction pure qui reçoit les valeurs actuelles de chaque dépendance et calcule le résultat dérivé.
- `stop()` : désabonne d'un coup toutes les dépendances amont ; peut être appelée lors de la désinstallation du composant.

### bind

`bind(src, fn)` appelle immédiatement `fn(src[0]())` une fois avec la valeur actuelle, puis s'abonne aux changements ultérieurs.

Renvoie une fonction de désabonnement, directement combinable avec le processus de nettoyage `unmount()` du composant.
