# NavMenu Menu de navigation supérieur réactif

Sur desktop, les liens de navigation en capsule effet verre s'affichent horizontalement (l'élément actif arbore un liseré double en surbrillance `.A`) ; si la largeur du viewport est `<= 700px`, le menu se replie automatiquement en bouton hamburger circulaire dont le clic ouvre le tiroir latéral `ui/Side`. Compatible également avec une liste de liens HTML `<a>` rendue statiquement par hydratation progressive.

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

- Desktop : `.NavList > .NavLink` et tiroir mobile : `.NavDrawer > .NavLink` partagent le même état
- L'état actif `.A` combine un effet glassmorphism et une texture de liseré double `3px double`
- Prend en charge le pré-rendu statique SSG, le CSR web et le multiplateforme via Lynx PAPI
