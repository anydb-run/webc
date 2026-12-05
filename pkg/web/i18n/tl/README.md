# @webc.site/web

Isang minimal na library para sa native na DOM operation sa browser, walang virtual DOM o runtime template parsing overhead.

Lahat ng interface sa ilalim ng build mode ng [Lynx](https://lynxjs.org/) ay maaaring awtomatikong i-map ng [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild) sa katumbas na mga node primitive ng [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx).

## Gamitin

Demo mula sa [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/web/examples/basic.js):

```js
import { $add, $attr, $b, $cls, $div, $on, $style, $txt } from '@webc.site/web'
import { clipWrite } from '@webc.site/web/clip.js'

const TEXT = 'https://webc.site'

// I-mount ang status bar na may action para kopyahin kapag kinlik at ibalik ang function para i-unmount ito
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

### Paglikha ng node

Nililikha ng sumusunod na function ang katumbas na elemento ng tag, at itinakda ang `className` kapag may ipinasa na hindi blangko na `cls`:

- `$new(tag, cls)`：Gumawa ng elemento gamit ang anumang pangalan ng tag
- `$div(cls)`, `$b(cls)`, `$span(cls)`, `$a(cls)`, `$img(cls)`: lumikha ng mga karaniwang ginagamit na semantic node
- `$scroll(cls)`：Gumawa ng elemento para sa scrollable container
- `$root()`：`document.body` ang ibinabalik

### Mga operasyon sa node

- `$txt(el, text)`：Itinakda ang `textContent`; kapag `null` o `undefined` ang ipinasa, itatakda ito sa isang empty string
- `$cls(el, cls)`：Pinapalitan ang `className` ng elemento
- `$attr(el, key, val)`：Isinusulat ang value ng attribute; kapag `true` ang `val`, isinusulat ang isang empty attribute, at kapag `false`, `null`, o `undefined`, inaalis ang attribute
- `$style(el, style_obj)`: Sinusuportahan ang inline style string o direktang pagsasanib ng style object
- `$add(parent, ...child_li)`：Maramihang idadagdag ang mga child node sa dulo
- $ins(parent, child, ref): Magpasok ng child node bago ang `ref` node (kung hindi isinama ang `ref`, idadagdag ito sa dulo)
- $rm(parent, child): Alisin ang tinukoy na child node mula sa parent node

### Pangangalaga sa event

- $on(el, evt, fn): I-bind ang event listener at ibalik ang function para sa pag-unbind; para makamit ang pagkakaisa sa iba't ibang platform, awtomatikong i-ma-map ang event name na `tap` sa `click` ng browser
- `$esc(fn)`：Nakikinig sa `keyup` event para sa `Escape` key sa `document.body`; kung ang kasalukuyang focus ay nasa loob ng `INPUT` o `TEXTAREA`, isasagawa muna ang blur, kung hindi ay iti-trigger ang `fn()` at ibabalik ang unbind function

### css at cssLoad

I-import mula sa `@webc.site/web/css.js` para sa independent na packaging at awtomatikong pag-mount at deduplication ng mga style sa mga component na ini-import sa pamamagitan ng online na URL:

- `css(txt, root = document)`: Isagawa ang deduplication sa `root` batay sa nilalaman ng teksto; unahing i-inject sa pamamagitan ng `CSSStyleSheet` at `adoptedStyleSheets`, at kung hindi suportado, i-fallback sa pagsulat sa isang `<style>` node.
- `cssLoad(url, doc = document)`：nag-aalis ng doble batay sa na-normalize na URL, at nagdaragdag ng `<link rel="stylesheet">` sa `document.head`

### clipWrite

Import mula sa `@webc.site/web/clip.js`, tawagin ang `navigator.clipboard.writeText(text)` ng browser para isulat ang text.

### scrollBind

Import mula sa `@webc.site/web/scroll.js`:

- `scrollBind(root, view, inner, bar, si, is_h = false)`: I-bind ang virtual scroll bar `bar` / slider `si` sa `view` at `inner` para sa hover-dragging, awtomatikong i-sync ang mga sukat gamit ang `ResizeObserver` at mga microtask, at magbalik ng `[sync, unmount]` control tuple.
