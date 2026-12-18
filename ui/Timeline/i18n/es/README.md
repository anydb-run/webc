# Navegación de línea de tiempo con tarjetas de fecha agrupadas por año

Lista de tarjetas de fechas agrupadas por año, orientada a la lista de artículos de blog y al registro de versiones. En escritorio, se muestra como barra lateral fija; en pantallas estrechas (`<= 860px`), se degrada a una lista normal de ancho de página. Admite renderizado CSR e hidratación estática SSG.

## Ejemplo de uso

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'Blog',
  [['2026', [['Lanzamiento del motor', '12-06', '/blog/release', true, '2026-12-06']]]],
  (href) => {}
)

// Hidratación progresiva del DOM estático (filtro desplegable de etiquetas al montar)
const unHydrate = timelineHydrate(document.getElementById('BlogSide'))
```

## Parámetros y exportaciones

- Exportación por defecto de `Timeline(dom, title, group_li, onPick, extraRender)`: devuelve `{ setGroups, setActive, setTitle, unmount }`
- Exportación nombrada de `timelineHydrate(root)`: hidrata el desplegable `.TagFilter` generado por SSR a `ui/TagFilter`; oculta tarjetas no coincidentes según su `data-tag` y años vacíos; devuelve la función de desmontaje.
