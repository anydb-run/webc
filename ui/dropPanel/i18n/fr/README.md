# Affiche une couche flottante près du bouton de déclenchement et gère le moment de sa fermeture

Réutilisable par Select, SelectSearch, DropMenu et InputDate. Associé au style LgPanel de Lg, il unifie les bordures, les coins arrondis, l'arrière-plan et les ombres. La couche flottante utilise le niveau d'affichage supérieur du navigateur afin d'éviter d'être tronquée par un conteneur à défilement. L'appelant est responsable du contenu, du rôle, de l'événement de déclenchement et du focus après ouverture.

```js
const panel = dropPanel(root, trigger, menu)
panel.open()
```

- `root` contient le bouton de déclenchement `trigger` et la couche flottante `menu`. Le quatrième paramètre permet de spécifier l'élément de positionnement ; par défaut, le bouton est utilisé.
- Le cinquième paramètre `fit(menu, width, height)` ajuste la taille de la grille en fonction de la largeur de la ligne externe et de la hauteur disponible, en privilégiant un affichage en haut.
- `isOpen()` permet de consulter l'état. L'attribut `aria-expanded` de l'élément déclencheur indique l'état de développement ; le style de la couche flottante peut être sélectionné via `:popover-open`. `position()` repositionne la couche après une modification du contenu.
- `close()` réduit la couche ; `dismiss()` restitue également le focus au bouton. Appuyer sur Échap équivaut à `dismiss()`. La couche se réduit lors d'un clic à l'extérieur, d'une sortie du focus, d'un défilement de la ligne externe ou d'un redimensionnement de la fenêtre.
- `unmount()` réduit la couche et nettoie les écouteurs ; les nœuds sont ensuite supprimés par l'appelant.
