# Menu déroulant d'actions

Déployez les actions à l'aide du bouton triangulaire. Le menu s'affiche en surimpression sur le navigateur et peut être placé dans une fenêtre contextuelle ou une liste à défilement. Il se réduit automatiquement lorsqu'on clique en dehors du menu ou que l'on fait défiler la liste.

```js
const [init, unmount] = DropMenu(dom, [[rename], [duplicate]], 'BtnC')
init('Plus d\'actions', ['Renommer', 'Créer une copie'])
```

- `DropMenu` convient aux opérations textuelles. Pour un seul élément, l'icône et le texte sont centrés ensemble. Pour un menu à plusieurs éléments, la largeur est déterminée par la ligne la plus longue et le texte est aligné à gauche.
- Chaque élément de menu est un tableau `[callback, iconClass?]`. Si un nom de classe est fourni, vous pouvez définir l'icône avec `.iconClass > .Ico`.
- Le troisième paramètre correspond au nom de la classe de style du bouton déclencheur. `DropMenu` utilise par défaut `BtnIco`.
- Appelez `init(nomDuMenu, listeDeTextes)` dans le callback `$i18n` pour changer de langue. Le bouton et le menu partagent le même nom d'accessibilité, et aucune bulle n'est affichée au survol.
- Utilisez les flèches haut et bas pour ouvrir le menu ou déplacer le focus, la touche Entrée pour exécuter, et la touche Échap pour réduire le menu et revenir au bouton déclencheur.
- Appelez `unmount()` pour supprimer le composant et les écouteurs.

## Points d'intégration

Fournissez d'abord le callback de clic pour chaque élément, puis utilisez `init(trigger, label_li)` pour définir les noms du bouton et des éléments de menu dans le même ordre. Pour changer uniquement la langue, il suffit de réinitialiser les libellés. Appelez `unmount()` lors de la désinstallation.

## Paramètres et exports

- Export par défaut `DropMenu(dom, item_li, cls = 'BtnIco')`, renvoyant `[init, unmount]`. Chaque élément est `[pick, iconClass?]`, et `cls` est le nom de la classe de style du bouton déclencheur.
- Export nommé `dropMount(dom, item_li, cls, panel_cls = '', fit, nextRow)`, renvoyant `[init, buttons, unmount]`. `panel_cls` ajoute une classe au panneau, `fit(menu, width, height)` ajuste la disposition de la couche flottante, et `nextRow(buttons, index, delta)` gère le déplacement par touches directionnelles dans une grille multi-lignes.
- `dropBind(dom, item_li, cls, panel_cls, onPick?, fit?, nextRow?)` reçoit un nœud d'élément de menu déjà créé et renvoie `[init, unmount]`. Après la sélection, le menu se réduit d'abord, puis `onPick(index)` est appelé, tout en conservant la navigation native du lien. Pour les menus de liens externes, vous pouvez utiliser directement [LinkMenu](https://webc.site/zh/ui/LinkMenu).

Le panneau d'icônes utilise [DropGrid](https://webc.site/zh/ui/DropGrid), la gestion automatique des boutons utilise [DropBar](https://webc.site/zh/ui/DropBar), et [DropChoice](https://webc.site/zh/ui/DropChoice) sert à identifier l'élément actif.
