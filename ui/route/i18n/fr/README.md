# Routage SPA léger via l'API History

Outil de routage SPA en JS pur basé sur l'API History du navigateur (uniquement pour le Web, non compatible avec Lynx), qui intercepte automatiquement les liens relatifs de même origine et prend en charge la navigation avant/arrière.

## Exemples d'utilisation

```js
import { routeInit } from './ui/route/_.js'

const [go, unmount] = routeInit((path) => {
  renderPage(path)
})
```

## Interfaces exportées

- `pathNorm(pathname)` : supprime les barres obliques superflues en début et fin de chemin et le normalise
- `routeInit(onRoute, skip_li)` : écoute `popstate` et les clics sur les balises `<a>` internes (ignore par défaut les préfixes de chemins statiques tels que `/doc/`, `/ls/`, etc.) et renvoie `[go, unmount]`
