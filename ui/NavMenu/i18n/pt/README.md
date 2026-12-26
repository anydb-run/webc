# NavMenu Menu de navegação superior responsivo

Exibe horizontalmente, em desktop, links de navegação em cápsulas de vidro independentes (reutilizando `.BtnP` do `Btn`, com a mesma altura e textura de `.BtnC` à direita; o item ativo `.A` é identificado por sombra interna). Com largura de viewport `<= 700px`, compacta automaticamente em um botão hambúrguer circular. No primeiro clique, carrega sob demanda a navegação lateral `ui/Side`; também suporta lista de links HTML `<a>` renderizada estaticamente com hidratação progressiva.

## Pontos de integração

Chame `NavMenu(dom, pop_dom?, onPick?)` para montar; retorna `[init, setActive, unmount]`. Use `init(items, active?)` para definir simultaneamente os links e a página atual; cada item exige apenas `[label, href]`. A página atual pode ser o endereço do link ou um índice a partir de 0; se omitido, mantém a seleção anterior. Para trocar apenas a página atual, use `setActive(key)`.

A navegação em desktop e o menu lateral móvel compartilham a função opcional `onPick(href, index, label)`, sem necessidade de valor de retorno. Ao fornecer um callback, a aplicação trata a redireção. Para navegação estática, chame `navMenuHydrate` para vincular aos links existentes; ao desmontar, chame a função de limpeza retornada.

## Uso

```js
import NavMenu, { navMenuHydrate } from '@webc.site/ui/NavMenu.js'

// Renderização no cliente
const [init, setActive, unmount] = NavMenu(nav_left, document.body)
init([
  ['Página inicial', '/zh/'],
  ['Documentação', '/zh/doc/dev'],
  ['Componentes', '/zh/ui/']
], '/zh/')

// Hidratação progressiva de HTML estático com SSG (mantém as tags <a> para SEO)
const un = navMenuHydrate(document.getElementById('NavMenu'), document.body)
```

## Recursos

- No desktop, `.NavList > .NavLink.BtnP` e na gaveta mobile, `.NavDrawer > .NavLink` compartilham o mesmo estado
- No desktop, o estilo dos links vem inteiramente de `.BtnP`, sem moldura extra; a borda esquerda alinha-se com o conteúdo da página `.PageW`, sem necessidade de compensação por margem negativa
- Suporta renderização prévia com SSG e renderização no cliente via Web

## Parâmetros e exportações

- A exportação padrão é `NavMenu(dom, pop_dom = null, onPick = null)`, retornando `[init, setActive, unmount]`. `pop_dom` é o contêiner de montagem do menu lateral móvel; se omitido, o nó raiz do menu é usado.
- `init(items, active = última seleção)` define a lista de links e o item atual. Cada item é `[label, href]`; `active` pode ser um endereço de link ou um índice a partir de zero.
- `setActive(indexOrHref)` atualiza o item atual e recolhe o menu lateral móvel. `onPick(href, index, label)` é acionado ao clicar em desktop ou no menu lateral; antes do disparo, o item atual já foi atualizado e a navegação nativa foi impedida.
- Exportação nomeada `navMenuHydrate(root, pop_dom = $root(), onPick = null)`: assume o controle de um `.NavMenu` pré-renderizado; `pop_dom` assume por padrão o nó raiz da página; retorna uma função de desmontagem. Se os botões ou a lista estiverem ausentes, retorna uma função nula.
