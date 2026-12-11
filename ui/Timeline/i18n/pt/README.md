# Navegação em linha do tempo com cartões de data agrupados por ano

Navegação em linha do tempo fixa no topo para listas de artigos de blog e registros de versão. Na área de trabalho, é exibida como cartões de vidro líquido sem sombra externa e com borda de seleção `3px double`. Em dispositivos móveis (`<= 860px`), contrai-se automaticamente para uma barra deslizante horizontal e é combinada com uma gaveta de arquivo completo `Side`. Suporta renderização CSR e hidratação estática SSG.

## Exemplo de uso

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'Blog',
  [['2026', [['Lançamento do motor', '12-06', '/blog/release', true, '2026-12-06']]]],
  document.body,
  (href) => {}
)

// DOM estático com hidratação progressiva
const unHydrate = timelineHydrate(document.getElementById('BlogSide'), document.body)
```

## Parâmetros e exportações

- Exportação padrão `Timeline(dom, title, group_li, pop_dom, onPick, extraRender)`: retorna `{ setGroups, setActive, setTitle, unmount }`
- Exportação nomeada `timelineHydrate(root, pop_dom, onPick)`: centraliza o cartão destacado em dispositivos móveis e anexa a gaveta de arquivo ao botão de acionamento, retornando a função de desmontagem
