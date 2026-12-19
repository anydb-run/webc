# Menu de navegação lateral com teto fosco

Painel de navegação embutido no teto e nas laterais com vidro líquido contínuo (sem sombra externa), que se recolhe/aparece de forma fluida em sincronia com a barra de navegação superior através de `var(--nav-top, 68px)`, controlando o posicionamento e limitando a altura da área visível. Inclui linha divisória para títulos, recuos multinível (`.L3`) e uma barra indicadora azul à esquerda para o estado atual, com suporte para renderização dinâmica via CSR e hidratação progressiva via SSG.

## Pontos-chave de integração

Passar uma lista `[label, href, active, level]` basta para manter o comportamento nativo dos links. Para navegação interna, passe `onPick(href, index, label)`; o item selecionado é atualizado primeiro. Menus estáticos existentes podem ser vinculados diretamente com `menuHydrate`. Ao desmontar, chame a função de limpeza correspondente.

## Exemplo de uso

```js
import Menu, { menuHydrate } from './ui/Menu/_.js'

const { init, setActive, unmount } = Menu(host, navigate)
init('Documentação', [
  ['Início rápido', '#start', true],
  ['Estrutura do diretório', '#tree', false, 3]
])

// DOM renderizado estaticamente com hidratação progressiva
const [syncActive, unHydrate] = menuHydrate(document.querySelector('.Menu'))
```

## Parâmetros e exportações

- `Menu(dom, onPick = null, cls = '')` monta a barra lateral e retorna `{ root, init, setActive, unmount }`. `cls` é adicionado ao nome de classe do nó raiz.
- `init(title, item_li)` atualiza sincronizadamente o título e a lista de links. Cada item é `[label, href, active?, level?]`. Se `level` for maior que 2, são usadas classes de recuo como `.L3`; caso omitido, o item é tratado como nível 1. Se o título for uma string vazia, a barra de título é ocultada.
- `setActive(indexOrHref)` atualiza o item atual com base no índice (a partir de zero) ou no endereço do link, rolando até torná-lo visível.
- Ao passar `onPick(href, index, label)`, antes do clique em um link, o item atual é atualizado, a navegação nativa é bloqueada e o callback é invocado. Após o retorno do callback, a aplicação decide a navegação.
- Exportação nomeada `menuHydrate(root, onPick = null)`: assume diretamente o nó `.Menu` pré-renderizado e retorna `[setActive, unmount]`. Se o nó não possuir `.MenuList`, retorna funções de operação vazias.
