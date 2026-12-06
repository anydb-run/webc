# Composant de recherche du panneau de commandes global

Bouton de recherche circulaire en verre dépoli associé à un panneau de filtrage contextuel, compatible avec les raccourcis clavier `/` et `Cmd+K`, la navigation par flèches haut/bas du clavier, ainsi qu'une mise en page adaptative pour le clavier logiciel sur mobile.

## Exemple d'utilisation

```js
const unmount = Search(
  nav_right,
  () => [['Copy', 'Composant de copie en un clic', '/Copy']],
  modal_host,
  ([name, , href]) => console.log(name, href)
)
```

## Paramètres et exportations

- Exportation par défaut de `Search(dom, listGet, pop_dom, onPick)` : monte le bouton de recherche et les raccourcis globaux, et renvoie `unmount()`
- Exportation nommée `searchOpen(pop_dom, listGet, onPick, onClose)` : affiche directement le panneau de recherche et renvoie la fonction de fermeture
- `listGet` : accepte un tableau ou une fonction synchrone/asynchrone renvoyant une liste au format `[name, brief, href?]`
