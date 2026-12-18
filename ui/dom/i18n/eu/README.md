# Web DOMaren jatorrizko primitibo-liburutegi minimalista

Hirugarrenen mendekotasunik gabeko arakatzailearen jatorrizko DOM eragiketak, gertaeren lotura eta garbiketa idempotenteei tresna-multzoa; eskuz idatzitako kode ereduak ordezten ditu eta burugabeko DOM testekin bateragarria da.

## Erabilera-adibidea

```js
import { $add, $btn, $div, $on, $rm, $txt, $un } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'Berretsi')
$add(box, btn)
$add(dom, box)

const unmount = $un([$on(btn, 'tap', () => {})], () => $rm(dom, box))
```

## Esportatutako interfazeak

- Nodoen sorrera: `$new(tag, cls)`, `$div(cls)`, `$b(cls)`, `$btn(cls)`（automatikoki `type="button"` ezartzen du）, `$span(cls)`, `$a(cls)`, `$img(cls)`, `$scroll(cls)`
- Nodoen irakurketa eta idazketa: `$txt(el, text)`, `$cls(el, cls)`, `$toggle(el, cls, on)`, `$attr(el, key, val)`, `$get(el, key)`, `$has(el, cls)`, `$find(root, cls)`, `$style(el, obj)`
- Zuhaitz-eragiketak: `$add(parent, ...children)`, `$ins(parent, child, ref)`, `$rm(parent, child)`, `$clear(el)`, `$root()`
- Gertaerak eta garbiketa: `$on(el, evt, fn, opt)`（`tap -> click` mapaketa eta gorbeheraren entzuleak pasiboak sostengatzen ditu）, `$hub(target, evt, fn)`（`WeakMap + Set` oinarritzat hartuta, helburu-gertaeraren arabera entzule jatorrizko bakarra partekatzen du eta zero-ra itzultzean automatikoki deskonektatzen da）, `$esc(fn)`, `un = $un(un_li, onDone)`
