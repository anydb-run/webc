# Минималистичка библиотека нативних Web DOM примитива

Скуп алата без зависности од трећих страна за нативне DOM операције, повезивање догађаја и идемпотентно чишћење у прегледачу; замењује ручно писани шаблонски код и компатибилан је са headless DOM тестирањем.

## Пример употребе

```js
import { $add, $btn, $div, $on, $rm, $txt, $un } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'Потврди')
$add(box, btn)
$add(dom, box)

const unmount = $un([$on(btn, 'tap', () => {})], () => $rm(dom, box))
```

## Експортовани интерфејси

- Креирање чворова: `$new(tag, cls)`, `$div(cls)`, `$b(cls)`, `$btn(cls)` (аутоматски поставља `type="button"`), `$span(cls)`, `$a(cls)`, `$img(cls)`, `$scroll(cls)`
- Читање и писање чворова: `$txt(el, text)`, `$cls(el, cls)`, `$toggle(el, cls, on)`, `$attr(el, key, val)`, `$get(el, key)`, `$has(el, cls)`, `$find(root, cls)`, `$style(el, obj)`
- Операције над дрветом: `$add(parent, ...children)`, `$ins(parent, child, ref)`, `$rm(parent, child)`, `$clear(el)`, `$root()`
- Догађаји и чишћење: `$on(el, evt, fn, opt)` (подржава мапирање `tap -> click` и пасивно слушање скроловања), `$hub(target, evt, fn)` (на основу `WeakMap + Set` за циљни догађај дели један нативни слушалац и аутоматски га одвезује када се број врати на нулу), `$esc(fn)`, `un = $un(un_li, onDone)`
