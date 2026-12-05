# @webc.site/web

Leabharlann bhun-eileamaidhean obair DOM thùsail a' bhrabhsair, gun DOM fhìor-chruthach agus gun chosgais parsaidh teimplid san rith-ùine.

Ghluaiseas [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild) gach earrann API gu fèin-ghluasadach gu bun-eileamaidhean co-ionann node [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) fo mhod togail [Lynx](https://lynxjs.org/).

## Cleachdadh

Tha an taisbeanadh a' tighinn bho [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/web/examples/basic.js):

```js
import { $add, $attr, $b, $cls, $div, $on, $style, $txt } from '@webc.site/web'
import { clipWrite } from '@webc.site/web/clip.js'

const TEXT = 'https://webc.site'

// Cuir còmhnard stàit le gnìomh còpachaidh-buaidh agus thill gnìomh fhuasglaidh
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

## Earrannan API

### Cruthachadh node

Cruthaicheas na gnìomhan gu h-ìosal eileamaidean taga co-fhreaghalach, agus nuair a chuirear `cls` neo-fhalach a-steach, settear `className`:

- `$new(tag, cls)`: cruthaich eileamaid a rèir ainm taga sam bith
- `$div(cls)`, `$b(cls)`, `$span(cls)`, `$a(cls)`, `$img(cls)`: cruthaich na nodean tìr-seòimh cumanta
- `$scroll(cls)`: cruthaich eileamaid cònaplast sgrolaig
- `$root()`: thill `document.body`

### Obraichean node

- `$txt(el, text)`: set `textContent`, agus nuair a chuirear `null` no `undefined` a-steach, cuir teacsa falamh
- `$cls(el, cls)`: còmraich `className` an eileamaid
- `$attr(el, key, val)`: sgrìobh luach feart; nuair a tha `val` = `true`, sgrìobh feart falamh, nuair a tha `false`, `null` no `undefined`, toir air falbh am feart
- `$style(el, style_obj)`: gabh teacsa stoidhle inlaid no oidhche stoidhle airson aonad sa bheò thar-dhìreach
- `$add(parent, ...child_li)`: cur nan nodean clachan ris an deireadh sa phaca
- `$ins(parent, child, ref)`: cuir a-steach am node clachan air beulaibh `ref` (ma thèid `ref` a chur às, cuir a-rithist ris an deireadh)
- `$rm(parent, child)`: toir air falbh an node clachan sònraichte bhon node phàrant

### Leughadair Tachartasan

- `$on(el, evt, fn)`: ceangail leughadair tachartais agus thill gnìomh fuasglaidh; gus aonachadh eadar-ùrlair, tha ainm tacharta `tap` air a ghluasad gu fèin-ghluasadach gu `click` a' bhrabhsair
- `$esc(fn)`: leugh `Escape` air `keyup` air `document.body`; ma tha an fòcas an-dràsta taobh a-staigh `INPUT` no `TEXTAREA`, cùm air falbh an fòcas an toiseach, mura h-eil, cuir an gnìomh `fn()`, agus thill gnìomh fuasglaidh

### css agus cssLoad

Air a thogail bho `@webc.site/web/css.js`, airson a' mhodaig neo-eisimeileach agus import URL en ligh airson stoidhlichean a chur air dòigh gu fèin-ghluasadach gun dàmhailt:

- `css(txt, root = document)`: dàmhailt `root` a rèir susbaint teacsa, cur a-steach le `CSSStyleSheet` agus `adoptedStyleSheets` anns a' chiad àite, leasachadh gu sgrìobhadh `<style>` nuair nach eil taic ann
- `cssLoad(url, doc = document)`: dàmhailt a rèir URL àbhaisteach, cuir `<link rel="stylesheet">` ris `document.head`

### clipWrite

Air a thogail bho `@webc.site/web/clip.js`, gairm `navigator.clipboard.writeText(text)` a' bhrabhsair airson teacsa a sgrìobhadh.

### scrollBind

Air a thogail bho `@webc.site/web/scroll.js`:

- `scrollBind(root, view, inner, bar, si, is_h = false)`: ceangail sgroladh-virtual `bar` / slaodair `si` le dragadh-suidhe air `view` agus `inner`, co-chruinnich meudan gu fèin-ghluasadach tro `ResizeObserver` agus micro-task, thill tuple smachd `[sync, unmount]`.
