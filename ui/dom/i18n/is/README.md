# Lítinn innbyggður Web-DOM-frumefnasafn

Eftirgeðsla-alausn safn fyrir innbyggðar DOM-aðgerðir, atburðatengingu og endurteknunaróháða hreinsun í vafranum, án þriðja aðila háðs, sem kemur í stað handskrifs sýnishorns og er samhæft við höfuðlausa DOM-prófanir.

## Notkunardæmi

```js
import { $add, $btn, $div, $on, $rm, $txt, $un } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'Staðfesta')
$add(box, btn)
$add(dom, box)

const unmount = $un([$on(btn, 'tap', () => {})], () => $rm(dom, box))
```

## Útfluttri gögn

- Nótaköpun: `$new(tag, cls)`, `$div(cls)`, `$b(cls)`, `$btn(cls)` (setur sjálfkrafa `type="button"`), `$span(cls)`, `$a(cls)`, `$img(cls)`, `$scroll(cls)`
- Nótalestr og rit: `$txt(el, text)`, `$cls(el, cls)`, `$toggle(el, cls, on)`, `$attr(el, key, val)`, `$get(el, key)`, `$has(el, cls)`, `$find(root, cls)`, `$style(el, obj)`
- Trjáformaðar aðgerðir: `$add(parent, ...children)`, `$ins(parent, child, ref)`, `$rm(parent, child)`, `$clear(el)`, `$root()`
- Atburðir og hreinsun: `$on(el, evt, fn, opt)` (styður `tap -> click`-vörpun og passíva rúllunareftirlit), `$hub(target, evt, fn)` (miðað við `WeakMap + Set` deilir einum innbyggðum hlustara eftir markmiði og atburði og losar sjálfkrafa þegar talan kemur í núll), `$esc(fn)`, `un = $un(un_li, onDone)`
