# Leabharlann phríomhúil DOM gréasáin nádúrtha fíorshimplí

Sraith uirlisí nádúrtha bhrabhsálaí don oibriú DOM, don nascadh eachtraí agus don ghlanadh idempotent, gan spleáchais tríú páirtí ar bith; cuireann sí isteach ar chóid shamplach lámhscríofa agus tá sé comhoiriúnach le tástálacha DOM gan cheann.

## Sampla úsáide

```js
import { $add, $btn, $div, $on, $rm, $txt, $un } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'Cinntigh')
$add(box, btn)
$add(dom, box)

const unmount = $un([$on(btn, 'tap', () => {})], () => $rm(dom, box))
```

## Comhéadain aschuir

- Cruthú nóid: `$new(tag, cls)`、`$div(cls)`、`$b(cls)`、`$btn(cls)`（socraíonn `type="button"` go huathoibríoch）、`$span(cls)`、`$a(cls)`、`$img(cls)`、`$scroll(cls)`
- Léamh agus scríobh nóid: `$txt(el, text)`、`$cls(el, cls)`、`$toggle(el, cls, on)`、`$attr(el, key, val)`、`$get(el, key)`、`$has(el, cls)`、`$find(root, cls)`、`$style(el, obj)`
- Oibríochtaí crainn: `$add(parent, ...children)`、`$ins(parent, child, ref)`、`$rm(parent, child)`、`$clear(el)`、`$root()`
- Eachtraí agus glanadh: `$on(el, evt, fn, opt)`（tacaíonn sé le mapáil `tap -> click` agus le heisteach scrollaithe pasif）、`$hub(target, evt, fn)`（bunaithe ar `WeakMap + Set`, comhroinneann sé éisteachtaí nádúrtha aonair de réir eachtraí an sprioc agus déanann sé dí-nascadh go huathoibríoch nuair a shroichtear nialas）、`$esc(fn)`、`un = $un(un_li, onDone)`
