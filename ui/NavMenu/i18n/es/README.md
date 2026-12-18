# Menú de navegación superior responsivo

En escritorio, se muestran horizontalmente enlaces de navegación en cápsulas de vidrio independientes entre sí (reutilizando `.BtnP` de `Btn`, con la misma altura y textura que `.BtnC` a la derecha; el elemento activo `.A` se identifica con una sombra cóncava). Cuando el ancho de la ventana es `<= 700px`, se colapsan automáticamente en un botón de hamburguesa circular que, al hacer clic, despliega el panel lateral de navegación `ui/Side`. También admite listas de enlaces HTML `<a>` con renderizado estático e hidratación progresiva.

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

- En escritorio, `.NavList > .NavLink.BtnP` y el panel móvil `.NavDrawer > .NavLink` comparten el mismo estado.
- En escritorio, el estilo de los enlaces proviene íntegramente de `.BtnP`, sin marcos adicionales. Su borde izquierdo se alinea con el contenido de la página `.PageW`, por lo que no requiere compensación mediante márgenes negativos.
- Compatible con la salida directa de pre-renderizado SSG y el renderizado en el cliente web
