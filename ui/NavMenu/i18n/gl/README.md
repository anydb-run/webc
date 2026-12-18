# NavMenu Menú de navegación superior responsivo

Na versión de escritorio amósanse horizontalmente ligazóns de navegación independentes en forma de cápsulas de vidro (reutilizando o `.BtnP` de `Btn`, coa mesma altura e textura que o `.BtnC` da dereita; o elemento activo `.A` indícase cunha sombra cóncava). Cando o ancho da vista é `<= 700px`, redúcense automaticamente a un botón de hamburguesa circular; ao premer, ábrese a gaveta lateral de navegación `ui/Side`. Tamén admite listas de ligazóns HTML `<a>` con renderizado estático progresivo e hidratación.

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

- Os `.NavList > .NavLink.BtnP` da versión de escritorio e os `.NavDrawer > .NavLink` da gaveta móbil comparten o mesmo estado.
- Na versión de escritorio, o estilo das ligazóns procede integramente de `.BtnP`, sen marcos adicionais; o bordo esquerdo alíñase co contido da páxina `.PageW`, polo que non se necesita compensación mediante marxe negativa.
- Admite tanto o renderizado directo con SSG como o renderizado no cliente web
