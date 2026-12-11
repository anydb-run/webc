# Minimalistická knihovna nativních primitiv pro webový DOM

Sada nástrojů pro nativní operace s DOM v prohlížeči, vazbu událostí a idempotentní čištění bez závislostí na třetích stranách, která nahrazuje ručně psaný standardní kód a je kompatibilní s testováním DOM v režimu headless.

## Příklady použití

```js
import { $add, $btn, $div, $on, $rm, $txt, $un } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'Potvrdit')
$add(box, btn)
$add(dom, box)

const unmount = $un([$on(btn, 'tap', () => {})], () => $rm(dom, box))
```

## Exportované rozhraní

- Vytváření uzlů: `$new(tag, cls)`, `$div(cls)`, `$b(cls)`, `$btn(cls)` (automaticky nastavuje `type="button"`), `$span(cls)`, `$a(cls)`, `$img(cls)`, `$scroll(cls)`
- Čtení a zápis uzlů: `$txt(el, text)`, `$cls(el, cls)`, `$toggle(el, cls, on)`, `$attr(el, key, val)`, `$get(el, key)`, `$has(el, cls)`, `$find(root, cls)`, `$style(el, obj)`
- Operace se stromem: `$add(parent, ...children)`, `$ins(parent, child, ref)`, `$rm(parent, child)`, `$clear(el)`, `$root()`
- Události a čištění: `$on(el, evt, fn, opt)` (podporuje mapování `tap -> click` a pasivní sledování scrollování), `$hub(target, evt, fn)` (na základě `WeakMap + Set` sdílí jediný nativní posluchač pro cílovou událost a při dosažení nuly se automaticky odpojí), `$esc(fn)`, `un = $un(un_li, onDone)`
