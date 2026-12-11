# Navegación de línea de tiempo con tarjetas de fecha agrupadas por año

Navegación de línea de tiempo fija por año para listas de artículos de blog y registros de versiones. En escritorio, se presenta con tarjetas de vidrio líquido sin sombra externa y un marco de selección de `3px double`; en móvil (`<= 860px`) se contrae automáticamente a un carril horizontal magnético acompañado del cajón de archivo completo de `Side`. Admite renderizado CSR e hidratación estática SSG.

## Ejemplo de uso

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'Blog',
  [['2026', [['Lanzamiento del motor', '12-06', '/blog/release', true, '2026-12-06']]]],
  document.body,
  (href) => {}
)

// Hidratación estática incremental del DOM
const unHydrate = timelineHydrate(document.getElementById('BlogSide'), document.body)
```

## Parámetros y exportaciones

- Exportación predeterminada `Timeline(dom, title, group_li, pop_dom, onPick, extraRender)`: devuelve `{ setGroups, setActive, setTitle, unmount }`
- Exportación con nombre `timelineHydrate(root, pop_dom, onPick)`: centra la tarjeta resaltada en móvil y monta el cajón de archivo en el botón de activación; devuelve la función de desmontaje
