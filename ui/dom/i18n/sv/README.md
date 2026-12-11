# Minimalistiskt inbyggt Web DOM-primitivbibliotek

Ett verktygsset för inbyggd DOM-manipulering, händelsebindning och idempotent sanering i webbläsaren, helt utan tredjepartsberoenden. Det ersätter manuellt skriven boilerplate-kod och är kompatibelt med headless DOM-testning.

## Användningsexempel

```js
import { $add, $btn, $div, $on, $rm, $txt, $un } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'Bekräfta')
$add(box, btn)
$add(dom, box)

const unmount = $un([$on(btn, 'tap', () => {})], () => $rm(dom, box))
```

## Exporterade gränssnitt

- Skapa noder: `$new(tag, cls)`, `$div(cls)`, `$b(cls)`, `$btn(cls)` (sätter automatiskt `type="button"`), `$span(cls)`, `$a(cls)`, `$img(cls)`, `$scroll(cls)`
- Läsa och skriva noder: `$txt(el, text)`, `$cls(el, cls)`, `$toggle(el, cls, on)`, `$attr(el, key, val)`, `$get(el, key)`, `$has(el, cls)`, `$find(root, cls)`, `$style(el, obj)`
- Trädoperationer: `$add(parent, ...children)`, `$ins(parent, child, ref)`, `$rm(parent, child)`, `$clear(el)`, `$root()`
- Händelser och sanering: `$on(el, evt, fn, opt)` (stöder `tap -> click`-mappning och passiv scroll-lyssning), `$hub(target, evt, fn)` (delar en enda inbyggd lyssnare per mål och händelse med hjälp av `WeakMap + Set` och avbinder automatiskt vid nollställning), `$esc(fn)`, `un = $un(un_li, onDone)`
