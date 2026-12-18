# Composant de recherche du panneau de commandes global

Bouton de recherche circulaire en verre dépoli associé à un panneau de filtrage contextuel, avec prise en charge des raccourcis clavier `/` et `Cmd+K`, mise à jour sans rechargement de la source de données de recherche lors du changement de langue, navigation clavier (haut/bas) et mise en page adaptative du clavier virtuel sur mobile.

## Exemple d'utilisation

```js
// Méthode 1 : passer un chargeur de liste (lang) => liste, mise à jour sans rechargement des données lors du changement de langue
const [setList, unmount] = Search(
  nav_right,
  (lang) => fetchCatalog(lang),
  modal_host,
  ([name, , href]) => go(href || '/' + name)
)

// Méthode 2 : utiliser $i18n pour pousser activement la dernière fonction de chargement (prise d'effet immédiate tant que le panneau est ouvert)
const un_i18n = $i18n((copy_title, copy_brief) => {
  setList(() => [[copy_title, copy_brief, '/Copy']])
})
```

## Paramètres et exportations

- Export par défaut `Search(dom, source, pop_dom, onPick)` : attache le bouton de recherche et les raccourcis clavier globaux, renvoie `[setList, unmount]`, `setList(nextSource)` accepte également une fonction de chargement
- Export nommé `searchOpen(pop_dom, source, onPick, onClose, onPushSub)` : ouvre directement le panneau de recherche et renvoie la fonction de fermeture
- `source(lang)` : fonction de chargement renvoyant une liste `[name, brief, href?]` ou une Promise ; réexécutée automatiquement au changement de langue
