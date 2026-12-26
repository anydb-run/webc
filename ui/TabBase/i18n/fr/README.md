# Navigation par onglets dont l'apparence peut être personnalisée

[Tab](https://webc.site/zh/ui/Tab) et [TabLine](https://webc.site/zh/ui/TabLine) partagent ce système d'état sélectionné et de raccourcis clavier. Il suffit de l'utiliser directement lorsque seule la navigation entre onglets est nécessaire.

```js
const { nav, setVal, setLabels, unmount } = TabBase(
  host,
  [['day', 'Dim'], ['week', 'Sem']],
  'day',
  (value, keyboard) => show(value)
)
```

- Chaque élément correspond successivement à la valeur, à l'étiquette et, en option, à `render(button, label)`. La fonction de rendu peut renvoyer une fonction de nettoyage.
- Les flèches gauche et droite permettent de basculer en boucle, tandis que `Home` et `End` sélectionnent respectivement le premier et le dernier élément. Les boutons d'étiquette utilisent la classe `.TabBtn` et reçoivent la classe `.A` lorsqu'ils sont sélectionnés.
- `setVal(value, false)` ne déclenche pas le quatrième paramètre `onChange(value, keyboard)` lors du changement. Le cinquième paramètre `onSelect(value, index, previous)` sert à synchroniser la vue externe ; il est également appelé lors de l'initialisation et des changements silencieux. Lors du premier appel, l'index de l'élément précédent est -1.
- Utilisez `setLabels(labels)` pour mettre à jour les étiquettes sur place, et appelez `unmount()` lors du démontage.

## Paramètres et exports

- `TabBase(dom, item_li, active_val, onChange, onSelect)` renvoie `{ nav, setVal, setLabels, unmount }`. Chaque élément de `item_li` est de la forme `[value, label = '', render?]`, où `render(button, label)` peut renvoyer une fonction de nettoyage. Si `active_val` n'est pas fourni, le premier élément est sélectionné.
- `onChange(value, keyboard)` est déclenché lors d'un changement effectué par l'utilisateur ; `keyboard` indique que le changement provient du clavier. `onSelect(value, index, previous)` est déclenché après l'initialisation, un changement utilisateur ou un changement silencieux ; lors de l'initialisation, l'index de l'élément précédent est -1.
- `setVal(value, notify = true, keyboard = false)` met à jour la valeur sélectionnée ; si `notify` est faux, `onChange` n'est pas appelé. `setLabels(label_li)` met à jour les textes des étiquettes selon leur index ; les éléments non fournis conservent leur valeur précédente.
