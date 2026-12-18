# Animation de chargement en CSS pur

Composant d'animation de chargement circulaire, léger et entièrement stylé, basé sur les jetons de conception `Lg`. Il adopte par défaut une palette de gris neutres et sobres (modifiable via `--c-load`), s'adapte automatiquement aux paramètres d'animation réduits et n'exporte aucun code JS au temps d'exécution.

## Exemples d'utilisation

```js
import './ui/Load/_.js'

const box = $div('LoadBox')
$add(box, $span('Load'))
```

## Description des classes de style

- `.Load` : indicateur de chargement circulaire par défaut de `24x24px`
- `.Load.Sm` : indicateur compact de `16x16px`, adapté à un affichage en ligne ou à la taille d'un bouton
- `.Load.Big` : indicateur de chargement visible de `36x36px`
- `.LoadBox` : conteneur d'espace réservé centré (hauteur minimale par défaut de `120px`), souvent utilisé comme espace réservé avant le montage de contenu asynchrone
