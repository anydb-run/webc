# NavMenu Menú de navegació superior responsiu

En escriptori, es mostren horitzontalment enllaços de navegació en càpsules de vidre independents entre si (reutilitzant `.BtnP` de `Btn`, amb la mateixa alçada i textura que `.BtnC` a la dreta; l'element actiu `.A` s'identifica amb una ombra còncava). Quan l'amplada de la finestra és `<= 700px`, es redueixen automàticament a un botó d'hamburguesa rodó; en fer-hi clic, apareix el calaix lateral de navegació `ui/Side`. També admet llistes d'enllaços HTML `<a>` amb renderització estàtica i hidratació progressiva.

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

- Les classes `.NavList > .NavLink.BtnP` d'escriptori i `.NavDrawer > .NavLink` del calaix mòbil comparteixen el mateix estat.
- L'estil dels enllaços d'escriptori depèn íntegrament de `.BtnP`, sense marcs addicionals; el marge esquerre queda alineat amb el contingut de la pàgina `.PageW`, de manera que no cal cap compensació mitjançant margines negatius.
- Admet la sortida directa de previsualització amb SSG i la renderització al client web
