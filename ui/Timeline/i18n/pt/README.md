# Navegação em linha do tempo com cartões de data agrupados por ano

Lista de cartões de data agrupados por ano para listas de artigos de blog e registros de versão; no desktop, exibe-se como barra lateral fixa, mas em telas estreitas (`<= 860px`) degrada para uma lista comum com largura da página, compatível com renderização CSR e hidratação estática SSG.

## Exemplo de uso

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'Blog',
  [['2026', [['Lançamento do motor', '12-06', '/blog/release', true, '2026-12-06']]]],
  (href) => {}
)

// Hidratação progressiva do DOM estático (filtro suspenso de tags montado)
const unHydrate = timelineHydrate(document.getElementById('BlogSide'))
```

## Parâmetros e exportações

- Exportação padrão `Timeline(dom, title, group_li, onPick, extraRender)`: retorna `{ setGroups, setActive, setTitle, unmount }`
- Exportação nomeada `timelineHydrate(root)`: hidrata o menu suspenso `.TagFilter` gerado diretamente pelo SSR para `ui/TagFilter`, ocultando cartões que não correspondem ao `data-tag` e anos vazios; retorna a função de desmontagem
