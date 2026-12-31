# Détermination de l'état de saisie clavier et déclenchement d'accessibilité

Fournit la détection des éléments de saisie modifiables et l'association du déclenchement clavier par Enter / Space, pour les boutons personnalisés et les raccourcis globaux.

## Points clés d'intégration

Pour intégrer l'activation clavier à un contrôle personnalisé, utilisez `onKeyTap(el, fn)` pour lier les touches Entrée et Espace, puis exécutez la fonction de désabonnement renvoyée lors du démontage. Les boutons natifs disposent déjà d'un comportement d'activation clavier. Pour les raccourcis clavier de page, vous pouvez d'abord utiliser `isEditable(event.target)` pour exclure les saisies de texte.

## Exemple d'utilisation

```js
import { isEditable, onKeyTap } from './ui/key/_.js'

if (!isEditable(e.target)) openSearch()
const un = onKeyTap(btn_el, () => handleClick())
```

## Interface exportée

- `isEditable(el)` : détermine si le nœud est un `INPUT`, un `TEXTAREA`, un `SELECT` ou une zone modifiable
- `onKeyTap(el, fn)` : lie le déclenchement par les touches `Enter` et `Space` sur un nœud bouton non natif et renvoie la fonction de dissociation

## Listes, grilles et onglets

- `verticalStep(event)` renvoie `-1` pour la flèche vers le haut et `1` pour la flèche vers le bas.
- `horizontalStep(event, root?)` gère les flèches gauche et droite selon la direction de lecture. Par défaut, il utilise la direction du document ; lorsqu'un conteneur est transmis, il se base sur la direction de mise en page effective de ce conteneur.
- Ces deux fonctions n'empêchent que le comportement par défaut des flèches correspondantes. Les autres touches, les touches pressées pendant la composition d'une saisie (IME) et les événements déjà traités renvoient tous `0`.
- `cycleIndex(index, delta, size)` parcourt la liste de bout en bout par pas de `1` ou `-1`. En l'absence de sélection, il démarre au premier ou au dernier élément ; pour une liste vide, il renvoie `-1`.
