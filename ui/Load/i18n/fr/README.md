# Animation de chargement en CSS pur

Il suffit d'importer `Load` individuellement pour afficher l'animation de chargement circulaire. Si la page a déjà importé `Lg`, celle-ci reprend sa palette de couleurs et son arrière-plan en verre ; vous pouvez également définir la couleur du cercle via `--c-load`. Le composant s'adapte automatiquement au paramètre système de réduction des effets dynamiques et s'exporte sans dépendance d'exécution JS.

## Points clés d'intégration

Placez le nœud `Load` dans la zone en attente. Au début de la requête, définissez `aria-busy` sur le conteneur ; une fois celle-ci terminée, supprimez l'indicateur et restaurez cet état. Utilisez `Load Sm` à l'intérieur d'un bouton, tout en appliquant l'attribut natif `disabled` ; c'est l'appelant qui contrôle le moment de sa restauration.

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
- `.LoadBox` affiche l'animation de chargement au centre de la zone de contenu, avec une hauteur minimale par défaut de `120px`.
- `.LoadBox.LoadFloat` affiche l'animation de chargement au centre de la fenêtre, ce qui convient à l'étape où le code de la fenêtre contextuelle n'est pas encore entièrement téléchargé et qu'aucun conteneur pour celle-ci n'existe encore dans la page. Elle n'intercepte pas les clics.
