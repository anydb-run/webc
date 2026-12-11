# Barra de navegação fixa no topo, transparente e flutuante

Barra de navegação com encaixes laterais, transparente e sem borda, que compartilha os tokens de layout `Lg` `--w-max` e `--pad-x` para alinhar à esquerda e à direita com o conteúdo abaixo, suporta recolher automaticamente ao rolar o contêiner para baixo e ressurgir ao rolar para cima, e exporta `[onNav, navEmit]` baseados em `rx.hook(true)` para sincronização de toda a página com estados externos como `--nav-top`.

## Exemplo de uso

```js
import Nav, { navBind, navEmit, onNav } from './ui/Nav/_.js'

const [left, right, unmount] = Nav(scroll_inner, scroll_view)
navBind(header_el, window, navEmit)
const un_sync = onNav((hide) => document.documentElement.classList.toggle('NavHide', hide))
```

## Parâmetros e exportações

- Exportação padrão `Nav(dom, scroll_view, onState)`: monta os encaixes esquerdo e direito e o listener de exibição/ocultação por rolagem, retorna `[left, right, unmount]`
- Exportações nomeadas `navBind(root, scroll_view, onState)`, `onNav(fn)`, `navEmit(hide, floated)`: vinculam nós de navegação existentes e compartilham notificações de estado de exibição/ocultação
