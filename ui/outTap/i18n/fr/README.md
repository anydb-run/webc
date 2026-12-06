# Écouteur de clic à l'extérieur

Écoute les événements de clic de la page ; déclenche le rappel lorsque la cible du clic n'est pas à l'intérieur du nœud racine spécifié. Applicable aux surcouches et à la fermeture des menus déroulants.

## Exemple d'utilisation

```js
import { onOutTap } from './ui/outTap/_.js'

const un = onOutTap(menu_root, () => {
  closeMenu()
})
```

## Paramètres et valeur de retour

- `root` : nœud de conteneur de référence ; les clics à l'intérieur ne déclenchent pas le rappel
- `fn(event)` : fonction de rappel déclenchée lors d'un clic dans la zone externe
- Retourne une fonction de nettoyage servant à retirer l'écouteur de clic global
