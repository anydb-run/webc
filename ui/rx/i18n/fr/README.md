# Conteneur de valeurs réactives minimaliste et abonnements dérivés

Conteneur de signaux réactifs en pure fonction, sans dépendance, compatible Web et Lynx, offrant un conteneur d'état, des calculs dérivés et une liaison d'effets secondaires.

## Exemple d'utilisation

```js
import { bind, calc, val } from './ui/rx/_.js'

const count = val(1),
  doubled = calc([count], (n) => n * 2),
  un = bind(doubled, (v) => console.log(v))
count[1](2)
un()
```

## Interface exportée

- `val(init)` : crée une valeur réactive et renvoie `[get, set, sub]` ; si la valeur ne change pas, la notification est automatiquement ignorée via `Object.is`
- `calc(dep_li, fn)` : dérive une valeur calculée à partir d'une liste de signaux dépendants et renvoie `[get, unmount, sub]`
- `bind(src, fn)` : exécute immédiatement le rappel une fois et s'abonne aux changements ; renvoie la fonction de désabonnement
