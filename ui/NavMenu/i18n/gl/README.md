# NavMenu Menú de navegación superior responsivo

En escritorio, amosa horizontalmente enlaces de navegación en cápsulas de vidro (o elemento activo leva un realce cun bordo dobre `.A`); cando o ancho da xanela é `<= 700px`, redúcese automaticamente a un botón de hamburguesa circular que, ao premer, abre a gaveta lateral `ui/Side`. Tamén admite listas de enlaces HTML `<a>` con hidratación progresiva para renderizado estático.

## Uso

```js
import NavMenu, { navMenuHydrate } from '@webc.site/ui/NavMenu.js'

// Renderizado no cliente
const [setItems, setActive, unmount] = NavMenu(
  nav_left,
  [
    ['Inicio', '/zh/', true],
    ['Documentación', '/zh/doc/dev', false],
    ['Componentes', '/zh/ui/', false]
  ],
  document.body
)

// Hidratación progresiva de HTML estático con SSG (conserva as etiquetas `<a>` para renderizado directo e SEO)
const un = navMenuHydrate(document.getElementById('NavMenu'), document.body)
```

## Características

- `.NavList > .NavLink` en escritorio e `.NavDrawer > .NavLink` na gaveta móbil comparten o mesmo estado
- O estado activo `.A` emprega un efecto de vidro e unha textura de bordo dobre `3px double`
- Admite tanto o renderizado directo con SSG como o renderizado no cliente web
