# @webc.site/web

Unha biblioteca minimalista de primitivas de operación nativas de DOM, sen DOM virtual nin sobrecarga de análise de plantillas en tempo de execución.

Todas as interfaces no modo de compilación [Lynx](https://lynxjs.org/) pódense mapear automaticamente por [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild) ás primitivas de nodo equivalentes de [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx).

## Uso

A demostración procede de [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/web/examples/basic.js):

```js
import { $add, $attr, $b, $cls, $div, $on, $style, $txt } from '@webc.site/web'
import { clipWrite } from '@webc.site/web/clip.js'

const TEXT = 'https://webc.site'

// Monta unha barra de estado cunha acción de copiar ao facer clic e devolve a función de desmontaxe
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

## Interfaces

### Creación de nodos

As seguintes funcións crean elementos coas etiquetas correspondentes e establecen `className` cando se pasa un `cls` non baleiro:

- `$new(tag, cls)`: crea un elemento co calquera nome de etiqueta
- `$div(cls)`, `$b(cls)`, `$span(cls)`, `$a(cls)`, `$img(cls)`: crean nodos semánticos de uso habitual
- `$scroll(cls)`: crea un elemento contedor con desprazamento
- `$root()`: devolve `document.body`

### Operacións con nodos

- `$txt(el, text)`: establece `textContent`; ao pasar `null` ou `undefined` pon unha cadea baleira
- `$cls(el, cls)`: sobrescribe o `className` do elemento
- `$attr(el, key, val)`: escribe o valor dun atributo; cando `val` é `true` escribe un atributo baleiro, e cando é `false`, `null` ou `undefined` elimina o atributo
- `$style(el, style_obj)`: admite cadeas de estilo en liña ou a fusión directa dun obxecto de estilos
- `$add(parent, ...child_li)`: engade nodos fillos en lote ao final
- `$ins(parent, child, ref)`: insire o nodo fillo antes do nodo `ref` (se se omite `ref`, engádese ao final)
- `$rm(parent, child)`: elimina o nodo fillo especificado do nodo pai

### Escucha de eventos

- `$on(el, evt, fn)`: vincula un escoitador de eventos e devolve a función de desvinculación; para lograr unificación entre plataformas, o nome de evento `tap` mapease automaticamente a `click` no navegador
- `$esc(fn)`: escoita a tecla `Escape` no evento `keyup` de `document.body`; se o foco actual está nun `INPUT` ou `TEXTAREA`, executa primeiro a perda de foco, senón dispara `fn()`, e devolve a función de desvinculación

### css e cssLoad

Impórtase de `@webc.site/web/css.js`, para que os compoñentes de empaquetado independente e de importación por URL en liña monten estilos deduplicados automaticamente:

- `css(txt, root = document)`: elimina duplicados en `root` segundo o contido do texto; inxéctase prioritariamente mediante `CSSStyleSheet` e `adoptedStyleSheets`, e en caso de non ser compatible, escríbese nun nó `<style>`
- `cssLoad(url, doc = document)`: elimina duplicados segundo a URL normalizada e engade un `<link rel="stylesheet">` a `document.head`

### clipWrite

Impórtase de `@webc.site/web/clip.js` e chama a `navigator.clipboard.writeText(text)` do navegador para escribir texto.

### scrollBind

Impórtase de `@webc.site/web/scroll.js`:

- `scrollBind(root, view, inner, bar, si, is_h = false)`: vincula unha barra de desprazamento virtual de arrastre ao pasar o rato `bar` / deslizador `si` en `view` e `inner`, sincroniza automaticamente as dimensións mediante `ResizeObserver` e microtareas e devolve a tupla de control `[sync, unmount]`.
