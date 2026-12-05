# @webc.site/web

Biblioteca de primitivas de manipulação minimalista para o DOM nativo do navegador, sem virtual DOM nem sobrecarga de análise de templates em tempo de execução.

No modo de build do [Lynx](https://lynxjs.org/), todas as interfaces podem ser automaticamente mapeadas pelo [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild) para as primitivas de nó equivalentes do [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx).

## Uso

Demonstração a partir de [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/web/examples/basic.js):

```js
import { $add, $attr, $b, $cls, $div, $on, $style, $txt } from '@webc.site/web'
import { clipWrite } from '@webc.site/web/clip.js'

const TEXT = 'https://webc.site'

// Monta uma barra de status com ação de copiar ao clicar e retorna a função de desmontagem
const mount = (dom) => {
  const root = $div('Copy'),
    btn = $b('Btn'),
    status = $div('Status')

  $txt(btn, 'Copy URL')
  $txt(status, 'Idle')
  $attr(btn, 'role', 'button')
  $style(root, { display: 'flex', gap: '8px' })
  $add(root, btn, status)
  $add(dom, root)

  const unTap = $on(btn, 'tap', async () => {
    await clipWrite(TEXT)
    $cls(root, 'Copy Done')
    $txt(status, 'Copied')
  })

  return () => {
    unTap()
    root.parentNode?.removeChild(root)
  }
}

export default mount
```

## Interface

### Criação de nós

As funções a seguir criam os elementos de tag correspondentes e, ao receber um `cls` não nulo, definem o `className`:

- `$new(tag, cls)`: Cria um elemento com qualquer nome de tag
- `$div(cls)`, `$b(cls)`, `$span(cls)`, `$a(cls)`, `$img(cls)`: Cria nós semânticos comuns
- `$scroll(cls)`: Cria um elemento de contêiner de rolagem
- `$root()`: Retorna `document.body`

### Operações com nós

- `$txt(el, text)`: Define o `textContent`; ao receber `null` ou `undefined`, define uma string vazia
- `$cls(el, cls)`: Substitui o `className` do elemento
- `$attr(el, key, val)`: Escreve o valor de um atributo; se `val` for `true`, escreve um atributo vazio; se `false`, `null` ou `undefined`, remove o atributo
- `$style(el, style_obj)`: Aceita strings de estilo inline ou mescla objetos de estilo diretamente
- `$add(parent, ...child_li)`: Adiciona em lote os filhos ao final
- `$ins(parent, child, ref)`: Insere o filho antes do nó `ref` (ao omitir `ref`, adiciona ao final)
- `$rm(parent, child)`: Remove o filho especificado do nó pai

### Escuta de eventos

- `$on(el, evt, fn)`: Vincula um listener de evento e retorna a função de desvinculação; para uniformização entre plataformas, o nome do evento `tap` é automaticamente mapeado para `click` no navegador
- `$esc(fn)`: Escuta a tecla `Escape` no evento `keyup` em `document.body`; se o foco atual estiver em um `INPUT` ou `TEXTAREA`, primeiro desfaça o foco; caso contrário, aciona `fn()` e retorna a função de desvinculação

### css e cssLoad

Importado de `@webc.site/web/css.js`, permite a montagem e deduplicação automáticas de estilos em componentes empacotados de forma independente ou importados via URL online:

- `css(txt, root = document)`: Deduplica com base no conteúdo de texto em `root`, priorizando a injeção via `CSSStyleSheet` e `adoptedStyleSheets`; se não suportado, faz fallback para escrita em um nó `<style>`
- `cssLoad(url, doc = document)`: Deduplica com base na URL normalizada e adiciona um `<link rel="stylesheet">` ao `document.head`

### clipWrite

Importado de `@webc.site/web/clip.js`, chama `navigator.clipboard.writeText(text)` do navegador para escrever texto.

### scrollBind

Importado de `@webc.site/web/scroll.js`:

- `scrollBind(root, view, inner, bar, si, is_h = false)`: Vincula em `view` e `inner` uma barra de rolagem virtual de arrastar ao passar o mouse `bar` / controle deslizante `si`, sincronizando automaticamente as dimensões por meio de `ResizeObserver` e microtarefas; retorna a tupla de controle `[sync, unmount]`.
