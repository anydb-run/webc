# Menu déroulant à sélection unique avec flèche

Exécutez `webc add DropChoice`. Idéal pour basculer entre différents modes à côté d'un titre fixe. L'élément sélectionné s'affiche en texte bleu avec une flèche SVG à gauche ; lors de la réouverture du menu, le focus revient sur cet élément.

```js
import DropChoice from './ui/DropChoice/_.js'

const [init, unmount] = DropChoice(tab, [byPassword, bySms])
init('Connexion par téléphone', ['Connexion par mot de passe', 'Connexion par SMS'], 0)
```

- `DropChoice(dom, pick_li, cls?)` reçoit les rappels d'options dans l'ordre ; le style par défaut du bouton déclencheur est `BtnIco`.
- `init(title, label_li, index?)` définit le nom pour les lecteurs d'écran, le texte des options et l'indice de sélection à partir de zéro. La première option est sélectionnée par défaut lors de l'initialisation. Lors d'un changement de langue, omettre l'indice permet de conserver la sélection.
- Une fois une option sélectionnée, le menu se réduit et le rappel correspondant est appelé. Les touches fléchées haut et bas déplacent le focus, et la touche Échap annule la sélection. `unmount()` supprime le bouton, le panneau et les écouteurs.
- Pour une opération ponctuelle, utilisez [DropMenu](https://webc.site/zh/ui/DropMenu) ; pour une grille d'icônes, utilisez [DropGrid](https://webc.site/zh/ui/DropGrid).
