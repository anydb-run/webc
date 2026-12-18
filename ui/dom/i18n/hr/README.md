# Minimalistička izvorna biblioteka DOM primitiva za web

Alatni skup za izvorne DOM operacije, vezanje događaja i idempotentno čišćenje u pregledaču, bez zavisnosti od trećih strana. Zamenjuje ručno pisane šablonske kodove i kompatibilan je s testiranjem DOM-a bez glave.

## Primer upotrebe

```js
import { $add, $btn, $div, $on, $rm, $txt, $un } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'Potvrdi')
$add(box, btn)
$add(dom, box)

const unmount = $un([$on(btn, 'tap', () => {})], () => $rm(dom, box))
```

## Izvozne interfejske funkcije

- Kreiranje čvorova: `$new(tag, cls)`, `$div(cls)`, `$b(cls)`, `$btn(cls)` (automatski postavlja `type="button"`), `$span(cls)`, `$a(cls)`, `$img(cls)`, `$scroll(cls)`
- Čitanje i pisanje čvorova: `$txt(el, text)`, `$cls(el, cls)`, `$toggle(el, cls, on)`, `$attr(el, key, val)`, `$get(el, key)`, `$has(el, cls)`, `$find(root, cls)`, `$style(el, obj)`
- Operacije nad stablom: `$add(parent, ...children)`, `$ins(parent, child, ref)`, `$rm(parent, child)`, `$clear(el)`, `$root()`
- Događaji i čišćenje: `$on(el, evt, fn, opt)` (podržava preslikavanje `tap -> click` i pasivno praćenje pomeranja), `$hub(target, evt, fn)` (na osnovu `WeakMap + Set` po cilju i događaju deli jedan izvorni slušalac i automatski ga odvezuje kada broj veza padne na nulu), `$esc(fn)`, `un = $un(un_li, onDone)`
