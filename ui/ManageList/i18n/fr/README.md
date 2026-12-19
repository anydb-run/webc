# Liste avec priorité et menu d'actions

Affiche les éléments par ordre de priorité décroissant, tout en conservant l'ordre d'origine pour les éléments de même priorité. Idéal pour placer le compte actuel ou les coordonnées principales en première ligne. La liste d'origine n'est pas modifiée.

```js
const unmount = ManageList(
  dom,
  [['Mira', 2], ['Kai', 1]],
  ([, state]) => state,
  ([name], { row, menu }) => {
    const label = $span(),
      init = menu([[() => select(name)]])
    $txt(label, name)
    $add(row, label)
    init(name, ['Sélectionner'])
  }
)
```

`render(item, { row, tools, menu, un_li })` est exécuté une fois pour chaque élément. Attachez le contenu principal à `row`, et l'avatar ou des boutons supplémentaires à `tools`. La zone d'outils est automatiquement masquée si elle est vide.

`menu([[pick, iconClass?], ...])` utilise [DropMenu](https://webc.site/zh/ui/DropMenu). Après sélection, `pick(trigger)` est appelé. La fonction `init(title, label_li)` retournée permet de mettre à jour le texte sur place. Ajoutez les écouteurs supplémentaires et les fonctions de nettoyage des sous-composants à `un_li` ; lors de la sortie de la page, appelez `unmount()`.

## Paramètres et exportations

`ManageList(dom, item_li, priority, render)` retourne une fonction de démontage.

- `dom` est le conteneur de montage, `item_li` est le tableau de données d'origine, et `priority(item)` retourne une priorité numérique. Le tri stable s'effectue par ordre décroissant, sans modifier le tableau d'origine.
- `render(item, context)` crée le contenu pour chaque élément. `context` contient `row`, `tools`, `menu` et `un_li`. `row` est le nœud de la ligne principale, `tools` est le nœud de la zone d'outils, et `un_li` collecte les écouteurs et les fonctions de nettoyage des sous-composants.
- `menu(action_li)` crée un menu d'actions. Chaque élément de `action_li` est de la forme `[pick, iconClass?]`. La fonction retournée est la fonction d'initialisation `init(title, label_li)` de DropMenu.
