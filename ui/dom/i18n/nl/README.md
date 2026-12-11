# Minimalistische native Web DOM-primitivebibliotheek

Een set tools voor native DOM-manipulatie, eventbinding en idempotente opruiming in de browser, zonder afhankelijkheden van derden. Vervangt handgeschreven boilerplatecode en is compatibel met headless DOM-tests.

## Gebruiksvoorbeelden

```js
import { $add, $btn, $div, $on, $rm, $txt, $un } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'Bevestigen')
$add(box, btn)
$add(dom, box)

const unmount = $un([$on(btn, 'tap', () => {})], () => $rm(dom, box))
```

## Geëxporteerde interfaces

- Nodes aanmaken: `$new(tag, cls)`, `$div(cls)`, `$b(cls)`, `$btn(cls)` (stelt automatisch `type="button"` in), `$span(cls)`, `$a(cls)`, `$img(cls)`, `$scroll(cls)`
- Nodes lezen en schrijven: `$txt(el, text)`, `$cls(el, cls)`, `$toggle(el, cls, on)`, `$attr(el, key, val)`, `$get(el, key)`, `$has(el, cls)`, `$find(root, cls)`, `$style(el, obj)`
- Boomstructuur bewerken: `$add(parent, ...children)`, `$ins(parent, child, ref)`, `$rm(parent, child)`, `$clear(el)`, `$root()`
- Eventen en opruiming: `$on(el, evt, fn, opt)` (ondersteunt `tap -> click`-mapping en passieve scroll-luisteraars), `$hub(target, evt, fn)` (deelt via `WeakMap + Set` één enkele native luisteraar per doel-event en ontbindt deze automatisch wanneer de telling nul wordt), `$esc(fn)`, `un = $un(un_li, onDone)`
