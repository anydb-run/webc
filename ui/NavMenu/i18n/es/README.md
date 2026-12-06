# Menú de navegación superior responsivo

En escritorio, muestra horizontalmente enlaces de navegación en cápsulas de efecto cristal (el elemento activo lleva un resaltado con doble borde `.A`). Con un ancho de ventana `<= 700px`, se colapsa automáticamente a un botón de hamburguesa circular que, al hacer clic, despliega el panel lateral `ui/Side`. También admite listas de enlaces HTML `<a>` con hidratación progresiva para renderizado estático.

## Uso

```js
import NavMenu, { navMenuHydrate } from '@webc.site/ui/NavMenu.js'

// Renderizado en cliente
const [setItems, setActive, unmount] = NavMenu(
  nav_left,
  [
    ['Inicio', '/zh/', true]
    ['Documentación', '/zh/doc/dev', false]
    ['Componentes', '/zh/ui/', false]
  ],
  document.body
)

// Hidratación progresiva de HTML estático con SSG (conserva las etiquetas <a> para SEO)
const un = navMenuHydrate(document.getElementById('NavMenu'), document.body)
```

## Características

- `.NavList > .NavLink` en escritorio y `.NavDrawer > .NavLink` en el panel móvil comparten el mismo estado.
- El estado activo `.A` emplea un efecto cristal y una textura de doble borde `3px double`.
- Admite renderizado directo con SSG, CSR web y compatibilidad multiplataforma con Lynx PAPI.
