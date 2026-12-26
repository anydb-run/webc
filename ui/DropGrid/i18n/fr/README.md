# Menu d'icônes disposées automatiquement

Exécutez `webc add DropGrid`. Le bouton circulaire à triangle déploie un panneau d'icônes, adapté aux barres d'outils et aux fenêtres contextuelles de connexion. Le panneau détermine le nombre de lignes et de colonnes en fonction de la largeur du conteneur, de l'espace disponible dans la fenêtre et de l'étiquette la plus longue ; la dernière ligne est centrée. En cas de hauteur insuffisante, le panneau peut être fait défiler.

```js
import DropGrid from './ui/DropGrid/_.js'

const [init, unmount] = DropGrid(row, [
  [copy, 'CopyIcon'],
  [share, 'ShareIcon']
])
init('Plus d'actions', ['Copier', 'Partager'])
```

- `DropGrid(dom, item_li, cls?)` dispose les icônes en fonction de la largeur de `dom`. `cls` correspond au style du bouton déclencheur, par défaut `BtnC`.
- Chaque élément est de la forme `[rappel, nom de classe d'icône]` ; les icônes sont définies via `.CopyIcon > .Ico`. `init(title, label_li)` met à jour simultanément le nom d'accessibilité du bouton et le texte des options ; un panneau déjà déployé est alors remesuré.
- Les touches directionnelles permettent de naviguer entre les lignes ou de se déplacer horizontalement. Entrée exécute l'action, Échap réduit le panneau et restitue le focus au bouton. Le composant réutilise la logique de positionnement et de fermeture de [DropMenu](https://webc.site/zh/ui/DropMenu). Appelez `unmount()` avant de le supprimer.
- Si vous devez afficher directement certains boutons en dehors du menu, utilisez [DropBar](https://webc.site/zh/ui/DropBar).
