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

// Méthode 2 : pousser activement la dernière liste via $i18n (prise d'effet immédiate tant que le panneau est ouvert)
const un_i18n = $i18n((copy_title, copy_brief) => {
  setList([[copy_title, copy_brief, '/Copy']])
})
```

## Paramètres et exportations

- Export par défaut `Search(dom, source, pop_dom, onPick)` : monte le bouton de recherche et les raccourcis clavier globaux, retourne `[setList, unmount]`
- Export nommé `searchOpen(pop_dom, source, onPick, onClose)` : ouvre directement le panneau de recherche et retourne la fonction de fermeture
- `source` : prend en charge un tableau de listes `[name, brief, href?]` ou une fonction de chargement dynamique `(lang) => list | Promise<list>`
