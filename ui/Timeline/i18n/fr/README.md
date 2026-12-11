# Navigation chronologique par cartes de dates groupées par année

Navigation chronologique par année, adhésive en haut de page, destinée aux listes d'articles de blog et journaux de version. Sur le bureau, elle s'affiche en cartes en verre liquide sans ombre externe avec un cadre de sélection `3px double` ; sur mobile (`<= 860px`), elle se replie automatiquement en rail horizontal adhésif associé à un tiroir `Side` d'archives complètes. Compatible avec le rendu CSR et l'hydratation statique SSG.

## Exemple d'utilisation

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'Blog',
  [['2026', [['Publication du moteur', '12-06', '/blog/release', true, '2026-12-06']]]],
  document.body,
  (href) => {}
)

// Hydratation statique progressive du DOM
const unHydrate = timelineHydrate(document.getElementById('BlogSide'), document.body)
```

## Paramètres et exports

- Export par défaut `Timeline(dom, title, group_li, pop_dom, onPick, extraRender)` : renvoie `{ setGroups, setActive, setTitle, unmount }`
- Export nommé `timelineHydrate(root, pop_dom, onPick)` : centre la carte surlignée sur mobile et attache un tiroir d'archives au bouton déclencheur, renvoie la fonction de démontage
