# @webc.site/web

Llyfrgell brodorau gweithredu DOM ymwneudol i'r porwr, heb DOM rhithuel na chost parsio temple amser-rhediad.

Mewn modd adeiladu [Lynx](https://lynxjs.org/), gellir mapio pob rhyngwyneb yn awtomatig i brodorau nodau cydbwyngol [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) gan [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild).

## Defnydd

Mae'r dangosiad o [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/web/examples/basic.js):

```js
import { $add, $attr, $b, $cls, $div, $on, $style, $txt } from '@webc.site/web'
import { clipWrite } from '@webc.site/web/clip.js'

const TEXT = 'https://webc.site'

// Gosod bar cyflwr gyda gweithred copïo trwy daro a dychwelyd swyddogaeth dadgysylltu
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

## Rhyngwynebau

### Creu Nodau

Mae'r swyddogaethau canlynol yn creu elfen tag cyfatebol, ac yn gosod `className` pan fydd `cls` nad yw'n wag yn cael ei chyflwyno:

- `$new(tag, cls)`: Creu elfen yn ôl enw tag arberth
- `$div(cls)`, `$b(cls)`, `$span(cls)`, `$a(cls)`, `$img(cls)`: Creu nodau semantig cyffredin
- `$scroll(cls)`: Creu elfen cynhwysydd sgrolio
- `$root()`: Dychwelyd `document.body`

### Gweithrediadau Nodau

- `$txt(el, text)`: Gosod `textContent`; pan fydd `null` neu `undefined` yn cael eu cyflwyno, gosod llythrennegi gwag
- `$cls(el, cls)`: Gohebio `className` yr elfen
- `$attr(el, key, val)`: Ysgrifennu gwerth priodwedd; pan fo `val` yn `true`, ysgrifennir priodwedd wag; pan fo `false`, `null` neu `undefined`, tynir y priodwedd
- `$style(el, style_obj)`: Cefnogi llinell arddull mewnol neu gyfuno gwrthun arddull yn uniongyrchol
- `$add(parent, ...child_li)`: Ychwanegu nodau plentyn yn gyfoes i'r di
- `$ins(parent, child, ref)`: Mewnosod plentyn cyn y nod `ref` (ynghylch `ref`, ychwanegir i'r di)
- `$rm(parent, child)`: Tynnu'r nod plentyn penodedig o'r nod rhiant

### Gwylio Digwyddiadau

- `$on(el, evt, fn)`: Cysylltu gwyliwr digwyddiad a dychwelyd swyddogaeth daderbyn; er cydlyndod ar draws platfformau, mapir enw digwyddiad `tap` yn awtomatig i `click` y porwr
- `$esc(fn)`: Gwrando ar bwythiad `Escape` ar `keyup` yn `document.body`; os yw'r ffocys presennol mewn `INPUT` neu `TEXTAREA`, colli'r ffocys yn gyntaf, fel arall trawiad `fn()`, a dychwelyd swyddogaeth daderbyn

### css a cssLoad

Mewnforiog o `@webc.site/web/css.js`, i osod arddulliau wedi dileu dyblygion yn awtomatig ar gyfer cydrannau cyfaddasu annibynnol a mewnforio URL ar-lein:

- `css(txt, root = document)`: Dileu dyblygion yn ôl cynhwys testun ar `root`, ffafrio mewnosod drwy `CSSStyleSheet` a `adoptedStyleSheets`; pan nad ydynt yn cefnogi, gollyngiad i ysgrifennu nod `<style>`
- `cssLoad(url, doc = document)`: Dileu dyblygion yn ôl URL canolraddol, ychwanegu `<link rel="stylesheet">` i `document.head`

### clipWrite

Mewnforiog o `@webc.site/web/clip.js`, galw ar `navigator.clipboard.writeText(text)` y porwr i ysgrifennu testun.

### scrollBind

Mewnforiog o `@webc.site/web/scroll.js`:

- `scrollBind(root, view, inner, bar, si, is_h = false)`: Cysylltu bar sgrolio rhithuel `bar` / llithrddyn `si` ar `view` a `inner`, cynwys dimensiynau yn awtomatig trwy `ResizeObserver` a thasgau bach, dychwelyd tŵbl `[sync, unmount]` rheoli.
