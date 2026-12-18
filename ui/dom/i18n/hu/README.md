# Minimális natív Web DOM primitívkönyvtár

Zéró harmadik féltől származó függőséget igénylő, böngészőben natív DOM-műveleteket, eseménykötést és idempotens tisztítást biztosító eszközkészlet, amely kiváltja a kézzel írt sablonkódot, és kompatibilis a fej nélküli DOM-tesztekkel.

## Használati példa

```js
import { $add, $btn, $div, $on, $rm, $txt, $un } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'Megerősítés')
$add(box, btn)
$add(dom, box)

const unmount = $un([$on(btn, 'tap', () => {})], () => $rm(dom, box))
```

## Exportált interfészek

- Node létrehozása: `$new(tag, cls)`, `$div(cls)`, `$b(cls)`, `$btn(cls)` (automatikusan beállítja a `type="button"` attribútumot), `$span(cls)`, `$a(cls)`, `$img(cls)`, `$scroll(cls)`
- Node olvasása és írása: `$txt(el, text)`, `$cls(el, cls)`, `$toggle(el, cls, on)`, `$attr(el, key, val)`, `$get(el, key)`, `$has(el, cls)`, `$find(root, cls)`, `$style(el, obj)`
- Fa műveletek: `$add(parent, ...children)`, `$ins(parent, child, ref)`, `$rm(parent, child)`, `$clear(el)`, `$root()`
- Események és tisztítás: `$on(el, evt, fn, opt)` (támogatja a `tap -> click` leképezést és a passzív görgetésfigyelést), `$hub(target, evt, fn)` (a `WeakMap + Set` alapján egyetlen natív figyelőt oszt meg a cél szerinti eseményekhez, és automatikusan leválasztja, amikor a referencia eléri a nullát), `$esc(fn)`, `un = $un(un_li, onDone)`
