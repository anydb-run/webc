# Navegación de liña temporal con tarxetas de data por grupos anuais

Lista de tarxetas de data agrupadas por ano, orientada a listaxes de artigos de blogue e rexistros de versións; en escritorio móstrase como barra lateral fixa, mentres que en pantallas estreitas (`<= 860px`) regrida a unha lista normal coa anchura da páxina. Admite renderizado CSR e hidratación estática SSG.

## Exemplo de uso

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'Blog',
  [['2026', [['Lanzamento do motor', '12-06', '/blog/release', true, '2026-12-06']]]],
  (href) => {}
)

// Hidratación progresiva do DOM estático (filtro desplegable de etiquetas de montaxe)
const unHydrate = timelineHydrate(document.getElementById('BlogSide'))
```

## Parámetros e exportacións

- A exportación por defecto `Timeline(dom, title, group_li, onPick, extraRender)` devolve `{ setGroups, setActive, setTitle, unmount }`
- A exportación por nome `timelineHydrate(root)` hidrata o filtro desplegable `.TagFilter` xerado directamente por SSR como `ui/TagFilter`, oculta as tarxetas non coincidentes segundo o `data-tag` da tarxeta e os anos baleiros, e devolve a función de desmontaxe.
