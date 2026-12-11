# Leabharlann bhun-ghnìomhan DOM tùsail airson an Lìn, air leth sìmplidh

Seata innealan airson obrachaidhean DOM tùsail ann am brabhsair, ceangal thachartasan agus glanadh idempotent, gun eisimeileachdan treas-phàrtaidh sam bith; tha e a’ gabhail àite còd samplach sgrìobhte le làimh agus co-chòrdail ri deuchainnean DOM gun cheann.

## Eisimpleir cleachdaidh

```js
import { $add, $btn, $div, $on, $rm, $txt, $un } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'Dearbhaich')
$add(box, btn)
$add(dom, box)

const unmount = $un([$on(btn, 'tap', () => {})], () => $rm(dom, box))
```

## Eadar-aghaidhean air an às-phortadh

- Cruthachadh nodha: `$new(tag, cls)`, `$div(cls)`, `$b(cls)`, `$btn(cls)` (a’ suidheachadh `type="button"` gu fèin-obrachail), `$span(cls)`, `$a(cls)`, `$img(cls)`, `$scroll(cls)`
- Leughadh is sgrìobhadh nodha: `$txt(el, text)`, `$cls(el, cls)`, `$toggle(el, cls, on)`, `$attr(el, key, val)`, `$get(el, key)`, `$has(el, cls)`, `$find(root, cls)`, `$style(el, obj)`
- Obrachaidhean craoibhe: `$add(parent, ...children)`, `$ins(parent, child, ref)`, `$rm(parent, child)`, `$clear(el)`, `$root()`
- Tachartasan is glanadh: `$on(el, evt, fn, opt)` (le taic do mhapatadh `tap -> click` agus èisteachd sgrolaidh neo-ghnìomhach), `$hub(target, evt, fn)` (stèidhichte air `WeakMap + Set`, a’ co-roinn aon èisteachd tùsail a rèir targaid is tachartais agus ga dì-cheangal gu fèin-obrachail nuair a thèid an cunntas gu neoni), `$esc(fn)`, `un = $un(un_li, onDone)`
