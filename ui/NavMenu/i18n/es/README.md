# Menú de navegación superior responsivo

En escritorio, los enlaces de navegación en cápsulas de vidrio independientes se muestran horizontalmente (reutilizando `.BtnP` de `Btn`, con la misma altura y textura que `.BtnC` a la derecha; el elemento activo `.A` se identifica con una sombra cóncava). Cuando el ancho de la ventana es `<= 700px`, se colapsa automáticamente en un botón de hamburguesa circular; al primer clic, se carga bajo demanda el panel lateral `ui/Side`. También admite listas de enlaces HTML `<a>` renderizados estáticamente con hidratación progresiva.

## Puntos clave de integración

Carga `NavMenu(dom, pop_dom?, onPick?)` para montar el menú; devuelve `[init, setActive, unmount]`. Usa `init(items, active?)` para establecer simultáneamente los enlaces y la página actual; cada elemento solo requiere `[label, href]`. La página actual puede ser una dirección de enlace o un índice que comienza en 0; si se omite, se mantiene la selección anterior. Para cambiar solo la página actual, usa `setActive(key)`.

La navegación de escritorio y el panel móvil comparten el callback opcional `onPick(href, index, label)`, que no requiere valor de retorno. Si se proporciona un callback, la aplicación se encarga de la redirección. En navegación estática, llama a `navMenuHydrate` para vincular los enlaces existentes; al desmontar, ejecuta la función de limpieza devuelta.

## Uso

```js
import NavMenu, { navMenuHydrate } from '@webc.site/ui/NavMenu.js'

// Renderizado en cliente
const [init, setActive, unmount] = NavMenu(nav_left, document.body)
init([
  ['Inicio', '/zh/'],
  ['Documentación', '/zh/doc/dev'],
  ['Componentes', '/zh/ui/']
], '/zh/')

// Hidratación progresiva de HTML estático con SSG (conserva las etiquetas <a> para SEO)
const un = navMenuHydrate(document.getElementById('NavMenu'), document.body)
```

## Características

- En escritorio, `.NavList > .NavLink.BtnP` y el panel móvil `.NavDrawer > .NavLink` comparten el mismo estado.
- En escritorio, el estilo de los enlaces proviene íntegramente de `.BtnP`, sin marcos adicionales. Su borde izquierdo se alinea con el contenido de la página `.PageW`, por lo que no requiere compensación mediante márgenes negativos.
- Compatible con la salida directa de pre-renderizado SSG y el renderizado en el cliente web

## Parámetros y exportaciones

- La exportación por defecto `NavMenu(dom, pop_dom = null, onPick = null)` devuelve `[init, setActive, unmount]`. `pop_dom` es el contenedor donde se monta el panel móvil; si se omite, se usa el nodo raíz del menú.
- `init(items, active = última selección)` establece la lista de enlaces y el elemento actual. Cada elemento es `[label, href]`; `active` puede ser una dirección de enlace o un índice que comienza en cero.
- `setActive(indexOrHref)` actualiza el elemento actual y cierra el panel móvil. `onPick(href, index, label)` se dispara al hacer clic en escritorio o en el panel; antes de dispararse, ya se ha actualizado el elemento actual y se ha bloqueado la redirección nativa.
- Exportación nombrada `navMenuHydrate(root, pop_dom = $root(), onPick = null)`: toma el control de un `.NavMenu` pre-renderizado; `pop_dom` es por defecto el nodo raíz de la página. Devuelve una función de desmontaje. Si faltan botones o la lista, devuelve una función de operación vacía.
