# Minimalistisk bibliotek til native Web DOM-primitiver

Et værktøjssæt uden tredjepartsafhængigheder til native DOM-manipulation i browseren, hændelsesbinding og idempotent oprydning, som erstatter håndskrevet boilerplate-kode og er kompatibelt med headless DOM-testning.

## Brugseksempel

```js
import { $add, $btn, $div, $on, $rm, $txt, $un } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'Bekræft')
$add(box, btn)
$add(dom, box)

const unmount = $un([$on(btn, 'tap', () => {})], () => $rm(dom, box))
```

## Eksportgrænseflade

- Nodeoprettelse: `$new(tag, cls)`, `$div(cls)`, `$b(cls)`, `$btn(cls)` (indstiller automatisk `type="button"`), `$span(cls)`, `$a(cls)`, `$img(cls)`, `$scroll(cls)`
- Læsning og skrivning af noder: `$txt(el, text)`, `$cls(el, cls)`, `$toggle(el, cls, on)`, `$attr(el, key, val)`, `$get(el, key)`, `$has(el, cls)`, `$find(root, cls)`, `$style(el, obj)`
- Træoperationer: `$add(parent, ...children)`, `$ins(parent, child, ref)`, `$rm(parent, child)`, `$clear(el)`, `$root()`
- Hændelser og oprydning: `$on(el, evt, fn, opt)` (understøtter `tap -> click`-mapping og passive scroll-lyttere), `$hub(target, evt, fn)` (baseret på `WeakMap + Set`, deler én enkelt native listener pr. målhændelse og afregistrerer automatisk, når tælleren når nul), `$esc(fn)`, `un = $un(un_li, onDone)`
