# Minimalistická natívna knižnica Web DOM primitív

Súbor nástrojov pre natívne manipulácie s DOM, viazanie udalostí a idempotentné čistenie priamo v prehliadači, bez závislostí od tretích strán. Nahradzuje ručne písaný boilerplate kód a je kompatibilný s testovaním DOM bez hlavy.

## Príklad použitia

```js
import { $add, $btn, $div, $on, $rm, $txt, $un } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'Potvrdiť')
$add(box, btn)
$add(dom, box)

const unmount = $un([$on(btn, 'tap', () => {})], () => $rm(dom, box))
```

## Exportované rozhrania

- Tvorba uzlov: `$new(tag, cls)`, `$div(cls)`, `$b(cls)`, `$btn(cls)` (automaticky nastaví `type="button"`), `$span(cls)`, `$a(cls)`, `$img(cls)`, `$scroll(cls)`
- Čítanie a zápis do uzlov: `$txt(el, text)`, `$cls(el, cls)`, `$toggle(el, cls, on)`, `$attr(el, key, val)`, `$get(el, key)`, `$has(el, cls)`, `$find(root, cls)`, `$style(el, obj)`
- Operácie so stromom: `$add(parent, ...children)`, `$ins(parent, child, ref)`, `$rm(parent, child)`, `$clear(el)`, `$root()`
- Udalosti a čistenie: `$on(el, evt, fn, opt)` (podporuje mapovanie `tap -> click` a pasívne počúvanie posúvania), `$hub(target, evt, fn)` (na základe `WeakMap + Set` zdieľa jediný natívny odpočúvač pre daný cieľ a udalosť a automaticky ho odpojí pri dosiahnutí nuly), `$esc(fn)`, `un = $un(un_li, onDone)`
