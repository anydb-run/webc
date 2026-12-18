# NavMenu Menu de navigation supérieur réactif

En mode bureau, affichage horizontal de liens de navigation en capsule vitrée indépendantes (réutilisation de `.BtnP` de `Btn`, même hauteur et même texture que `.BtnC` à droite ; l'élément actif `.A` est signalé par une ombre en creux). Pour une largeur de viewport `<= 700px`, les liens se replient automatiquement en un bouton hamburger circulaire ; un clic ouvre le tiroir latéral de navigation `ui/Side`. Supporte également une liste de liens HTML `<a>` en rendu statique avec hydratation progressive.

## Utilisation

```js
import NavMenu, { navMenuHydrate } from '@webc.site/ui/NavMenu.js'

// Rendu côté client
const [setItems, setActive, unmount] = NavMenu(
  nav_left,
  [
    ['Accueil', '/zh/', true],
    ['Documentation', '/zh/doc/dev', false],
    ['Composants', '/zh/ui/', false]
  ],
  document.body
)

// Hydratation progressive HTML statique SSG (préserve les balises <a> générées pour le SEO)
const un = navMenuHydrate(document.getElementById('NavMenu'), document.body)
```

## Fonctionnalités

- En mode bureau, `.NavList > .NavLink.BtnP` et, dans le tiroir mobile, `.NavDrawer > .NavLink` partagent le même état
- En mode bureau, le style des liens provient entièrement de `.BtnP`, sans cadre supplémentaire ; leur bord gauche est aligné avec le contenu de la page `.PageW`, sans compensation par marge négative
- Prend en charge la génération statique (SSG) et le rendu côté client Web
