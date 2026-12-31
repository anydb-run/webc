# Barre de boutons à icônes adaptative

Exécutez `webc add DropBar`. La barre affiche une ligne d'icônes circulaires dans l'ordre. En cas d'espace insuffisant, un bouton triangulaire apparaît à la dernière position ; un clic le déplie pour ouvrir [DropGrid](https://webc.site/zh/ui/DropGrid). Lorsque le conteneur s'élargit, d'autres boutons reviennent en ligne.

```js
import DropBar from './ui/DropBar/_.js'

const [init, unmount] = DropBar(form, [
  [google, 'Google'],
  [github, 'GitHub'],
  [apple, 'Apple']
])
init('Plusieurs méthodes de connexion', ['Google', 'GitHub', 'Apple'])
```

- `DropBar(dom, item_li, cls?)` reçoit un conteneur, une liste `[fonction de rappel, classe d'icône]` et une classe de style facultative pour la barre. Le style des icônes, par exemple `.Google > .Ico`, s'applique à la fois en ligne et dans le panneau.
- `init(title, label_li, aria_li?)` définit le nom d'accessibilité du bouton de dépliage, le texte du panneau et, le cas échéant, le texte d'accessibilité des boutons en ligne. Si le troisième paramètre est omis, le texte du panneau est réutilisé.
- `unmount()` désinscrit le surveillance de redimensionnement, ferme le panneau et supprime les boutons.
