# O bibliotecă minimalistă de primitive DOM web native

Un set de instrumente native pentru browser, fără dependențe terțe, pentru manipularea DOM, legarea evenimentelor și curățarea idempotentă, care înlocuiește codul standard scris manual și este compatibil cu testarea DOM headless.

## Exemplu de utilizare

```js
import { $add, $btn, $div, $on, $rm, $txt, $un } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'Confirmare')
$add(box, btn)
$add(dom, box)

const unmount = $un([$on(btn, 'tap', () => {})], () => $rm(dom, box))
```

## Interfețe exportate

- Crearea nodurilor: `$new(tag, cls)`, `$div(cls)`, `$b(cls)`, `$btn(cls)` (setează automat `type="button"`), `$span(cls)`, `$a(cls)`, `$img(cls)`, `$scroll(cls)`
- Citirea și scrierea nodurilor: `$txt(el, text)`, `$cls(el, cls)`, `$toggle(el, cls, on)`, `$attr(el, key, val)`, `$get(el, key)`, `$has(el, cls)`, `$find(root, cls)`, `$style(el, obj)`
- Operații pe arbore: `$add(parent, ...children)`, `$ins(parent, child, ref)`, `$rm(parent, child)`, `$clear(el)`, `$root()`
- Evenimente și curățare: `$on(el, evt, fn, opt)` (acceptă maparea `tap -> click` și ascultarea pasivă a derulării), `$hub(target, evt, fn)` (partajează un singur ascultător nativ pentru evenimentul țintă pe baza `WeakMap + Set` și se dezleagă automat când contorul ajunge la zero), `$esc(fn)`, `un = $un(un_li, onDone)`
