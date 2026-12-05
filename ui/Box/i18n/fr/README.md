# Fenêtre modale (prend en charge le masque, le bouton de fermeture et la fermeture via la touche Échap)

Calque modale flou centré, prenant en charge la personnalisation du contenu de la carte et un rappel de fermeture.

## Exemple d'utilisation

```js
import Box from './Box/_.js'
import { $add, $div, $txt } from '@webc.site/web'

const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'Contenu de l'invite')
  $add(card, title)
  return () => {}
})
```

## Description des paramètres

- `render(card, boxClose)`：monte le contenu de la fenêtre modale et peut renvoyer une fonction de nettoyage
- `dom` : Conteneur de montage cible, utilise par défaut `$root()`
- cls : classe supplémentaire ajoutée au nœud racine `.Box` (par exemple, `Wide` pour une fenêtre pop-up large)
- onClose : rappel de notification après la fermeture de la fenêtre pop-up
- closable : indique si la fermeture via la superposition, le bouton en haut à droite et la touche `Échap` est autorisée, par défaut `true`
