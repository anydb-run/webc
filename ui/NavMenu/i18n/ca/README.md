# NavMenu Menú de navegació superior responsiu

En escriptori, mostra en horitzontal enllaços de navegació en forma de càpsula de vidre (l'element actiu porta un ressalt amb un doble contorn `.A`); quan l'amplada de la finestra és `<= 700px`, es col·lapsa automàticament en un botó d'hamburguesa rodó que, en fer-hi clic, desplega el calaix lateral `ui/Side`. També admet llistes d'enllaços HTML `<a>` amb hidratació progressiva i renderització estàtica.

## Ús

```js
import NavMenu, { navMenuHydrate } from '@webc.site/ui/NavMenu.js'

// Renderització al client
const [setItems, setActive, unmount] = NavMenu(
  nav_left,
  [
    ['Inici', '/zh/', true],
    ['Documentació', '/zh/doc/dev', false],
    ['Components', '/zh/ui/', false]
  ],
  document.body
)

// Hidratació progressiva de l'HTML estàtic amb SSG (conserva les etiquetes <a> per a SEO)
const un = navMenuHydrate(document.getElementById('NavMenu'), document.body)
```

## Característiques

- `.NavList > .NavLink` a escriptori i `.NavDrawer > .NavLink` al calaix mòbil comparteixen el mateix estat
- L'estat actiu `.A` adopta un efecte de vidre i una textura de doble vora de `3px double`
- Admet la sortida directa de previsualització amb SSG i la renderització al client web
