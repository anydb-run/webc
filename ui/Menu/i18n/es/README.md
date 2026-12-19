# Menú de navegación lateral esmerilado adherido

Panel de navegación superior y lateral de cristal líquido sin costuras (sin sombras externas), que se contrae y se expande de forma fluida junto con la barra de navegación superior mediante `var(--nav-top, 68px)`, estableciendo su posición y limitando la altura del área visible. Incluye una línea divisoria para títulos, sangría multinivel (`.L3`) y una barra indicadora azul a la izquierda para el estado actual. Admite renderizado dinámico con CSR e hidratación progresiva con SSG.

## Puntos clave de integración

Pasa una lista de `[label, href, active, level]` para preservar el comportamiento nativo de los enlaces. Si necesitas navegación dentro del sitio, pasa `onPick(href, index, label)`; el elemento seleccionado se actualizará primero. Los menús estáticos existentes pueden unirse directamente con `menuHydrate`. Llama a la función de limpieza correspondiente al desmontar.

## Ejemplo de uso

```js
import Menu, { menuHydrate } from './ui/Menu/_.js'

const { init, setActive, unmount } = Menu(host, navigate)
init('Documentación', [
  ['Guía rápida', '#start', true],
  ['Estructura del directorio', '#tree', false, 3]
])

// Renderizado estático con hidratación progresiva del DOM
const [syncActive, unHydrate] = menuHydrate(document.querySelector('.Menu'))
```

## Parámetros y exportaciones

- `Menu(dom, onPick = null, cls = '')` monta la barra lateral y devuelve `{ root, init, setActive, unmount }`. `cls` se añade a la clase del nodo raíz.
- `init(title, item_li)` actualiza de forma síncrona el título y la lista de enlaces. Cada elemento es `[label, href, active?, level?]`; si `level` es mayor que 2, se usan clases de sangrado como `.L3`; si se omite, se trata como elemento de primer nivel. Si el título es una cadena vacía, se oculta la barra de título.
- `setActive(indexOrHref)` actualiza el elemento actual según el índice (a partir de cero) o la dirección del enlace y desplaza la vista hasta que sea visible.
- Al pasar `onPick(href, index, label)`, antes de hacer clic en un enlace se actualiza el elemento actual, se impide el salto nativo y se invoca la callback; una vez que la callback devuelve el control, la aplicación decide la navegación.
- Exportación nombrada `menuHydrate(root, onPick = null)`: toma directamente el control de los nodos `.Menu` prerrenderizados y devuelve `[setActive, unmount]`. Si el nodo carece de `.MenuList`, devuelve una función no-op.
