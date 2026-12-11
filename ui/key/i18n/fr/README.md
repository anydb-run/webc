# Détermination de l'état de saisie clavier et déclenchement d'accessibilité

Fournit la détection des éléments de saisie modifiables et l'association du déclenchement clavier par Enter / Space, pour les boutons personnalisés et les raccourcis globaux.

## Exemple d'utilisation

```js
import { isEditable, onKeyTap } from './ui/key/_.js'

if (!isEditable(e.target)) openSearch()
const un = onKeyTap(btn_el, () => handleClick())
```

## Interface exportée

- `isEditable(el)` : détermine si le nœud est un `INPUT`, un `TEXTAREA`, un `SELECT` ou une zone modifiable
- `onKeyTap(el, fn)` : lie le déclenchement par les touches `Enter` et `Space` sur un nœud bouton non natif et renvoie la fonction de dissociation
