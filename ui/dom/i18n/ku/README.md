# Pirtûkxaneya bingehîn a DOM-a Webê ya xwemalî ya herî sade

Komeke amûran a xwemalî ya gerokê ji bo xebitandina DOMê, girêdana bûyeran û paqijkirina îdempotent bêyî tu girêdayiyên aliyê sêyem, ku cihê koda şablonê ya destnivîsk digire û bi ceribandina DOM-a bêserî re lihevhatî ye.

## Mînaka bikaranînê

```js
import { $add, $btn, $div, $on, $rm, $txt, $un } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'Piştrast bike')
$add(box, btn)
$add(dom, box)

const unmount = $un([$on(btn, 'tap', () => {})], () => $rm(dom, box))
```

## Navrûyên derxistî

- Afirandina girêdanan: `$new(tag, cls)`、`$div(cls)`、`$b(cls)`、`$btn(cls)`（bi xweber `type="button"` saz dike）、`$span(cls)`、`$a(cls)`、`$img(cls)`、`$scroll(cls)`
- Xwendin û nivîsîna girêdanan: `$txt(el, text)`、`$cls(el, cls)`、`$toggle(el, cls, on)`、`$attr(el, key, val)`、`$get(el, key)`、`$has(el, cls)`、`$find(root, cls)`、`$style(el, obj)`
- Kiryarên darî: `$add(parent, ...children)`、`$ins(parent, child, ref)`、`$rm(parent, child)`、`$clear(el)`、`$root()`
- Bûyer û paqijkirin: `$on(el, evt, fn, opt)`（piştgirî dide nexşekirina `tap -> click` û guhdarîkirina skrola pasîf）、`$hub(target, evt, fn)`（li ser bingeha `WeakMap + Set` li gorî bûyera armancê guhdarîkerekî xwemalî yê yekane parve dike û dema ku jimartin sifir dibe bi xweber girêdanê radike）、`$esc(fn)`、`un = $un(un_li, onDone)`
