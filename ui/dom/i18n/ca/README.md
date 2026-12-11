# Biblioteca mínima de primitives natives del DOM web

Conjunt d'eines per a l'operació del DOM natiu del navegador, la vinculació d'esdeveniments i la neteja idempotent, sense dependències de tercers; substitueix el codi repetitiu escrit a mà i és compatible amb proves de DOM headless.

## Exemples d'ús

```js
import { $add, $btn, $div, $on, $rm, $txt, $un } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'D\'acord')
$add(box, btn)
$add(dom, box)

const unmount = $un([$on(btn, 'tap', () => {})], () => $rm(dom, box))
```

## Interfícies exportades

- Creació de nodes: `$new(tag, cls)`, `$div(cls)`, `$b(cls)`, `$btn(cls)` (estableix automàticament `type="button"`), `$span(cls)`, `$a(cls)`, `$img(cls)`, `$scroll(cls)`
- Lectura i escriptura de nodes: `$txt(el, text)`, `$cls(el, cls)`, `$toggle(el, cls, on)`, `$attr(el, key, val)`, `$get(el, key)`, `$has(el, cls)`, `$find(root, cls)`, `$style(el, obj)`
- Operacions d'arbre: `$add(parent, ...children)`, `$ins(parent, child, ref)`, `$rm(parent, child)`, `$clear(el)`, `$root()`
- Esdeveniments i neteja: `$on(el, evt, fn, opt)` (admet el mapeig `tap -> click` i l'escolta passiva de desplaçament), `$hub(target, evt, fn)` (comparteix un únic escolta natiu per objectiu i esdeveniment mitjançant `WeakMap + Set` i el desvincula automàticament quan arriba a zero), `$esc(fn)`, `un = $un(un_li, onDone)`
