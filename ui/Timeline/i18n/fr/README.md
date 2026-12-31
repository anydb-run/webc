# Navigation chronologique par cartes de dates groupées par année

Liste de cartes de dates groupées par année, destinée aux listes d'articles de blog et aux journaux de versions. Sur ordinateur, elle s'affiche en tant que barre latérale fixée en haut ; sur les écrans étroits (`<= 860px`), elle se réduit à une liste classique sur toute la largeur de la page. Compatible avec le rendu CSR et l'hydratation statique SSG.

## Points clés d'intégration

La chronologie utilise une liste groupée comme source de données. Une fois `onPick(href, name)` transmis, c'est l'application qui gère la redirection. `init(title, group_li)` met à jour de façon synchrone le titre, les groupes par année et le total. `setActive(indexOrHref)` met à jour uniquement l'élément courant. Pour une page statique, il suffit d'appeler `timelineHydrate(root)` pour prendre en charge le filtrage par tags.

## Exemple d'utilisation

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const [init, setActive, unmount] = Timeline(host, navigate)
init('Blog', [
  ['2026', [['Lancement du moteur', '12-06', '/blog/release', true, '2026-12-06']]]
])

// Hydratation progressive du DOM statique (montage du filtre déroulant par balises)
const unHydrate = timelineHydrate(document.getElementById('BlogSide'))
```

## Paramètres et exports

- `Timeline(dom, onPick = null, extraRender = null)` renvoie `[init, setActive, unmount]`.
- `init(title, group_li)` met à jour le titre, les groupes et le nombre. Chaque groupe est de la forme `[année, liste d'articles]`, et chaque article de la forme `[titre, date, lien, sélectionné, date ISO]` ; le lien vaut par défaut une chaîne vide, la sélection par défaut `false`, et si la date ISO est omise, le texte de date affiché est utilisé.
- `setActive(indexOrHref)` met à jour l'élément courant selon un index commençant à zéro ou une adresse de lien. Une fois `onPick(href, name)` transmis, le clic sur une carte empêche la navigation native et déclenche le rappel ; une fois celui-ci exécuté, c'est l'application qui décide de la navigation.
- `extraRender(act)` reçoit le nœud de la zone d'actions au premier montage ; il permet d'ajouter des boutons ou des composants et renvoie une fonction de nettoyage.
- Export nommé `timelineHydrate(root)` : hydrate la liste déroulante `.TagFilter` rendue en SSR en `ui/TagFilter`, masque les cartes non correspondantes et les années vides selon le `data-tag` des cartes, et renvoie une fonction de démontage.
