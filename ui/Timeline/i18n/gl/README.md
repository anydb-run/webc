# Navegación de liña temporal con tarxetas de data por grupos anuais

Navegación de liña temporal anclada por anos, orientada a listaxes de artigos de blog e rexistros de versións. En escritorio, preséntase con tarxetas de vidro líquido sen sombra externa e cun marco de selección `3px double`; en móbiles (`<= 860px`), redúcese automaticamente a unha raíl horizontal adhesiva e combínase cun caixón de arquivo completo `Side`. Admite renderizado CSR e hidratación estática SSG.

## Exemplo de uso

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'Blog',
  [['2026', [['Lanzamento do motor', '12-06', '/blog/release', true, '2026-12-06']]]],
  document.body,
  (href) => {}
)

// Hidratación progresiva do DOM estático
const unHydrate = timelineHydrate(document.getElementById('BlogSide'), document.body)
```

## Parámetros e exportacións

- Exportación por defecto `Timeline(dom, title, group_li, pop_dom, onPick, extraRender)`: devolve `{ setGroups, setActive, setTitle, unmount }`
- Exportación nomeada `timelineHydrate(root, pop_dom, onPick)`: centra a tarxeta destacada en móbiles e engade o caixón de arquivo ao botón de activación; devolve a función de desmontaxe
