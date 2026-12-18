# Bibliotekë minimale e primitiveve native të DOM-it në Web

Një grup mjetesh native të shfletuesit për manipulimin e DOM-it, lidhjen e ngjarjeve dhe pastrimin idempotent, pa varësi nga palë të treta; zëvendëson kodin shabllon të shkruar me dorë dhe është i pajtueshëm me testime të DOM-it pa kokë.

## Shembull përdorimi

```js
import { $add, $btn, $div, $on, $rm, $txt, $un } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'Konfirmo')
$add(box, btn)
$add(dom, box)

const unmount = $un([$on(btn, 'tap', () => {})], () => $rm(dom, box))
```

## Ndërfaqet e eksportuara

- Krijimi i nyjeve: `$new(tag, cls)`, `$div(cls)`, `$b(cls)`, `$btn(cls)` (vendos automatikisht `type="button"`), `$span(cls)`, `$a(cls)`, `$img(cls)`, `$scroll(cls)`
- Leximi dhe shkrimi i nyjeve: `$txt(el, text)`, `$cls(el, cls)`, `$toggle(el, cls, on)`, `$attr(el, key, val)`, `$get(el, key)`, `$has(el, cls)`, `$find(root, cls)`, `$style(el, obj)`
- Operacione mbi pemën: `$add(parent, ...children)`, `$ins(parent, child, ref)`, `$rm(parent, child)`, `$clear(el)`, `$root()`
- Ngjarjet dhe pastrimi: `$on(el, evt, fn, opt)` (mbështet mapimin `tap -> click` dhe dëgjimin pasiv të skrollimit), `$hub(target, evt, fn)` (bazuar në `WeakMap + Set`, ndan një dëgjues të vetëm native sipas objektit dhe ngjarjes dhe shkëputet automatikisht kur numri shkon në zero), `$esc(fn)`, `un = $un(un_li, onDone)`
