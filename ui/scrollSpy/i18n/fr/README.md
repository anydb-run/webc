# Suivi et mise en évidence des ancres de défilement

Un écouteur de défilement léger et purement en JS, qui calcule en temps réel l'index du titre actuellement lu dans la fenêtre ou dans un conteneur défilant, et pilote la mise en évidence automatique du sommaire latéral ; fournit également un outil de scan automatique des titres, `spyScan`.

## Points clés d'intégration

Fournissez les nœuds de titre dans l'ordre de lecture ainsi que `onActive(index, el)`. Lors de la liaison, synchronisez immédiatement l'élément courant ; par la suite, le rappel n'est appelé que lorsque l'élément actif change. Après la reconstruction du contenu principal, supprimez d'abord l'ancien écouteur, puis reliez à nouveau avec la nouvelle liste de titres.

## Exemples d'utilisation

```js
import scrollSpy, { spyScan } from './ui/scrollSpy/_.js'

const heading_li = spyScan(article_el),
  un = scrollSpy(
    heading_li.map(([, , , el]) => el),
    (idx) => setActive(idx)
  )
```

## Paramètres et exports

- Exporte par défaut `scrollSpy(target_li, onActive, scroll_view = window, offset = 110)` : `target_li` est une table d'éléments fixe, écoute l'événement de défilement de `scroll_view` et appelle le rappel `onActive(idx, el)` lorsque l'index de l'élément correspondant change. Retourne la fonction de nettoyage `unmount()`.
- Export nommé `spyScan(container, sel = 'h2[id], h3[id]')` : scanne les éléments de titre munis d'un `id` à l'intérieur du conteneur, retourne `[[id, text, level, el], ...]`
