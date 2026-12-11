# Side Panneau latéral

Composant de tiroir latéral coulissant à mimétisme vitré, intégrant le défilement virtuel `ui/Scroll`, la fermeture par masque, le raccourci clavier Échap ainsi que la fermeture par geste de balayage sur mobile.

## Utilisation

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, 'left', (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'Contenu du tiroir'
  item.onclick = close
  body.append(item)
})

side.open()
```

## Paramètres

- `dom` : conteneur parent auquel le nœud du tiroir est attaché
- `side` : direction du glissement, valeurs possibles : `'left'` (par défaut), `'right'`, `'top'`, `'bottom'`
- `render(body, close)` : rappel de rendu du contenu, pouvant retourner une fonction de nettoyage
- `onClose` : rappel déclenché lors de la fermeture

Renvoie `{ open, close, toggle, isOpen, body, sync, unmount }`.
