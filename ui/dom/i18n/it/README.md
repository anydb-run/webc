# Libreria minimalista di primitive native per il DOM Web

Set di strumenti nativi del browser per la manipolazione del DOM, il binding degli eventi e la pulizia idempotente, senza dipendenze di terze parti; sostituisce il codice boilerplate scritto a mano ed è compatibile con i test DOM headless.

## Esempio di utilizzo

```js
import { $add, $btn, $div, $on, $rm, $txt, $un } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'Conferma')
$add(box, btn)
$add(dom, box)

const unmount = $un([$on(btn, 'tap', () => {})], () => $rm(dom, box))
```

## Interfacce esportate

- Creazione di nodi: `$new(tag, cls)`, `$div(cls)`, `$b(cls)`, `$btn(cls)` (imposta automaticamente `type="button"`), `$span(cls)`, `$a(cls)`, `$img(cls)`, `$scroll(cls)`
- Lettura e scrittura dei nodi: `$txt(el, text)`, `$cls(el, cls)`, `$toggle(el, cls, on)`, `$attr(el, key, val)`, `$get(el, key)`, `$has(el, cls)`, `$find(root, cls)`, `$style(el, obj)`
- Operazioni sull'albero: `$add(parent, ...children)`, `$ins(parent, child, ref)`, `$rm(parent, child)`, `$clear(el)`, `$root()`
- Eventi e pulizia: `$on(el, evt, fn, opt)` (supporta la mappatura `tap -> click` e i listener passivi di scroll), `$hub(target, evt, fn)` (basato su `WeakMap + Set`, condivide un unico listener nativo per evento del target e lo rimuove automaticamente quando il conteggio arriva a zero), `$esc(fn)`, `un = $un(un_li, onDone)`
