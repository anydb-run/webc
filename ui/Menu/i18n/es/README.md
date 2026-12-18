# Menú de navegación lateral esmerilado adherido

Panel de navegación superior y lateral de cristal líquido sin costuras (sin sombras externas), que se contrae y se expande de forma fluida junto con la barra de navegación superior mediante `var(--nav-top, 68px)`, estableciendo su posición y limitando la altura del área visible. Incluye una línea divisoria para títulos, sangría multinivel (`.L3`) y una barra indicadora azul a la izquierda para el estado actual. Admite renderizado dinámico con CSR e hidratación progresiva con SSG.

## Ejemplo de uso

```js
import Menu, { menuHydrate } from './ui/Menu/_.js'

const { setItems, setActive, setTitle, unmount } = Menu(
  host,
  'Documentación',
  [
    ['Guía rápida', '#start', true],
    ['Estructura del directorio', '#tree', false, 3]
  ],
  (href, idx) => {}
)

// Renderizado estático con hidratación progresiva del DOM
const [syncActive, unHydrate] = menuHydrate(document.querySelector('.Menu'))
```

## Parámetros y exportaciones

- Exportación por defecto `Menu(dom, title, item_li, onPick)`: los elementos se refieren a `[label, href, active, level]` y devuelve `{ setItems, setActive, setTitle, unmount }`
- Exportación nombrada `menuHydrate(root, onPick)`: toma directamente el nodo `.Menu` prerrenderizado y devuelve `[setActive, unmount]`
