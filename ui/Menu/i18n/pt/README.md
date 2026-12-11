# Menu de navegação lateral com teto fosco

Painel de navegação embutido no teto e nas laterais com vidro líquido contínuo (sem sombra externa), que se recolhe/aparece de forma fluida em sincronia com a barra de navegação superior através de `var(--nav-top, 68px)`, controlando o posicionamento e limitando a altura da área visível. Inclui linha divisória para títulos, recuos multinível (`.L3`) e uma barra indicadora azul à esquerda para o estado atual, com suporte para renderização dinâmica via CSR e hidratação progressiva via SSG.

## Exemplo de uso

```js
import Menu, { menuHydrate } from './ui/Menu/_.js'

const { setItems, setActive, setTitle, unmount } = Menu(
  host,
  'Documentação',
  [
    ['Início rápido', '#start', true],
    ['Estrutura do diretório', '#tree', false, 3]
  ],
  (href, idx) => {}
)

// DOM renderizado estaticamente com hidratação progressiva
const [syncActive, unHydrate] = menuHydrate(document.querySelector('.Menu'))
```

## Parâmetros e exportações

- Exportação padrão `Menu(dom, title, item_li, onPick)`: os itens referem-se a `[label, href, active, level]`, retornando `{ setItems, setActive, setTitle, unmount }`
- Exportação nomeada `menuHydrate(root, onPick)`: assume diretamente o nó `.Menu` pré-renderizado, retornando `[setActive, unmount]`
