# Side Panneau latéral

Composant de tiroir latéral coulissant à mimétisme vitré, intégrant le défilement virtuel `ui/Scroll`, la fermeture par masque, le raccourci clavier Échap ainsi que la fermeture par geste de balayage sur mobile.

## Points clés d'intégration

Transmettez l'hôte et `render(body, close)` pour créer le tiroir, puis appelez `open()` pour l'afficher. `close()` masque le tiroir tout en conservant son contenu ; la fonction optionnelle `onClose()` est exécutée de manière concomitante. Pour une suppression définitive, appelez `unmount()`, ce qui déclenche également la logique de nettoyage renvoyée par la fonction de rendu du contenu.

## Utilisation

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'Contenu du tiroir'
  item.onclick = close
  body.append(item)
})

side.open()
```

## Paramètres

- `dom` : conteneur parent auquel le nœud du tiroir est attaché
- `render(body, close)` : rappel de rendu du contenu, pouvant retourner une fonction de nettoyage
- `side` : direction du glissement, valeurs possibles : `'left'` (par défaut), `'right'`, `'top'`, `'bottom'`
- `onClose` : rappel déclenché lors de la fermeture

Renvoie `{ open, close, toggle, isOpen, body, sync, unmount }`.
