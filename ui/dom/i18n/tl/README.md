# Minimalistang native na Web DOM primitive library

Isang toolset para sa native na DOM manipulation, event binding, at idempotent cleanup sa browser na walang third-party dependencies, na pumapalit sa manu-manong boilerplate code at compatible sa headless DOM testing.

## Halimbawa ng paggamit

```js
import { $add, $btn, $div, $on, $rm, $txt, $un } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'Kumpirmahin')
$add(box, btn)
$add(dom, box)

const unmount = $un([$on(btn, 'tap', () => {})], () => $rm(dom, box))
```

## Mga inilabas na interface

- Paggawa ng node: `$new(tag, cls)`, `$div(cls)`, `$b(cls)`, `$btn(cls)` (awtomatikong nagtatakda ng `type="button"`), `$span(cls)`, `$a(cls)`, `$img(cls)`, `$scroll(cls)`
- Pagbasa at pagsulat sa node: `$txt(el, text)`, `$cls(el, cls)`, `$toggle(el, cls, on)`, `$attr(el, key, val)`, `$get(el, key)`, `$has(el, cls)`, `$find(root, cls)`, `$style(el, obj)`
- Mga operasyon sa tree: `$add(parent, ...children)`, `$ins(parent, child, ref)`, `$rm(parent, child)`, `$clear(el)`, `$root()`
- Mga event at cleanup: `$on(el, evt, fn, opt)` (sumusuporta sa `tap -> click` mapping at passive scroll listening), `$hub(target, evt, fn)` (batay sa `WeakMap + Set`, nagbabahagi ng iisang native listener ayon sa target event at awtomatikong nag-a-unbind kapag umabot sa zero), `$esc(fn)`, `un = $un(un_li, onDone)`
