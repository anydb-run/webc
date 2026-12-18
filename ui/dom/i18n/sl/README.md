# Minimalistična knjižnica izvornih primitivov za spletni DOM

Nabor orodij za izvorno upravljanje DOM v brskalniku, vezavo dogodkov in idempotentno čiščenje, brez odvisnosti od zunanjih knjižnic. Nadomešča ročno pisano ponavljajočo kodo in je združljiv s testiranjem DOM v brezglavem okolju.

## Primer uporabe

```js
import { $add, $btn, $div, $on, $rm, $txt, $un } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'Potrdi')
$add(box, btn)
$add(dom, box)

const unmount = $un([$on(btn, 'tap', () => {})], () => $rm(dom, box))
```

## Izvozni vmesniki

- Ustvarjanje vozlišč: `$new(tag, cls)`, `$div(cls)`, `$b(cls)`, `$btn(cls)` (samodejno nastavi `type="button"`), `$span(cls)`, `$a(cls)`, `$img(cls)`, `$scroll(cls)`
- Branje in pisanje vozlišč: `$txt(el, text)`, `$cls(el, cls)`, `$toggle(el, cls, on)`, `$attr(el, key, val)`, `$get(el, key)`, `$has(el, cls)`, `$find(root, cls)`, `$style(el, obj)`
- Operacije na drevesu: `$add(parent, ...children)`, `$ins(parent, child, ref)`, `$rm(parent, child)`, `$clear(el)`, `$root()`
- Dogodki in čiščenje: `$on(el, evt, fn, opt)` (podpira preslikavo `tap -> click` in pasivno poslušanje drsenja), `$hub(target, evt, fn)` (na podlagi `WeakMap + Set` za vsak dogodek na cilju uporablja en sam izvorni poslušalec in ga ob padcu števila na nič samodejno odstrani), `$esc(fn)`, `un = $un(un_li, onDone)`
