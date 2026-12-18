# Navigation chronologique par cartes de dates groupées par année

Liste de cartes de dates groupées par année, destinée aux listes d'articles de blog et aux journaux de versions. Sur ordinateur, elle s'affiche en tant que barre latérale fixée en haut ; sur les écrans étroits (`<= 860px`), elle se réduit à une liste classique sur toute la largeur de la page. Compatible avec le rendu CSR et l'hydratation statique SSG.

## Exemple d'utilisation

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'Blog',
  [['2026', [['Publication du moteur', '12-06', '/blog/release', true, '2026-12-06']]]],
  (href) => {}
)

// Hydratation progressive du DOM statique (montage du filtre déroulant par balises)
const unHydrate = timelineHydrate(document.getElementById('BlogSide'))
```

## Paramètres et exports

- Export par défaut `Timeline(dom, title, group_li, onPick, extraRender)` : renvoie `{ setGroups, setActive, setTitle, unmount }`
- Export nommé `timelineHydrate(root)` : hydrate le menu déroulant `.TagFilter` généré en sortie directe SSR en `ui/TagFilter`, masque les cartes non correspondantes et les années vides selon l'attribut `data-tag` de chaque carte, et renvoie une fonction de désinstallation.
