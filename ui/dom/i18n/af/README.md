# Minimalistiese inheemse Web-DOM-primitiefbiblioteek

’n Gereedskapstel vir inheemse DOM-bewerking, gebeurteniskoppeling en idempotente opruiming in die blaaier, sonder derdeparty-afhanklikhede; vervang handgeskrewe sjabloonkode en is versoenbaar met koplose DOM-toetsing.

## Gebruiksvoorbeeld

```js
import { $add, $btn, $div, $on, $rm, $txt, $un } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'Bevestig')
$add(box, btn)
$add(dom, box)

const unmount = $un([$on(btn, 'tap', () => {})], () => $rm(dom, box))
```

## Geëksporteerde API

- Node-skepping: `$new(tag, cls)`, `$div(cls)`, `$b(cls)`, `$btn(cls)` (stel outomaties `type="button"` in), `$span(cls)`, `$a(cls)`, `$img(cls)`, `$scroll(cls)`
- Node-lees en -skryf: `$txt(el, text)`, `$cls(el, cls)`, `$toggle(el, cls, on)`, `$attr(el, key, val)`, `$get(el, key)`, `$has(el, cls)`, `$find(root, cls)`, `$style(el, obj)`
- Boomstruktuurbewerking: `$add(parent, ...children)`, `$ins(parent, child, ref)`, `$rm(parent, child)`, `$clear(el)`, `$root()`
- Gebeurtenisse en opruiming: `$on(el, evt, fn, opt)` (ondersteun `tap -> click`-toewysing en passiewe rolluisteraars), `$hub(target, evt, fn)` (gebaseer op `WeakMap + Set`; deel ’n enkele inheemse luisteraar per teikengebeurtenis en ontkoppel outomaties wanneer die telling nul bereik), `$esc(fn)`, `un = $un(un_li, onDone)`
