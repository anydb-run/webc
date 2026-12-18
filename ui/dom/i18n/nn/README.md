# Minimalistisk, nativt bibliotek for Web-DOM-primitivar

Eit verktøyssett for nativ DOM-operasjonar, hendingstilkopling og idempotent opprydding i nettlesaren, utan avhengigheiter til tredjepart. Erstattar manuelt skriven malkode og er kompatibelt med hovudlause DOM-testar.

## Bruksempel

```js
import { $add, $btn, $div, $on, $rm, $txt, $un } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'Bekreft')
$add(box, btn)
$add(dom, box)

const unmount = $un([$on(btn, 'tap', () => {})], () => $rm(dom, box))
```

## Eksporterte grensesnitt

- Oppretting av nodar: `$new(tag, cls)`, `$div(cls)`, `$b(cls)`, `$btn(cls)` (set automatisk `type="button"`), `$span(cls)`, `$a(cls)`, `$img(cls)`, `$scroll(cls)`
- Lesing og skriving av nodar: `$txt(el, text)`, `$cls(el, cls)`, `$toggle(el, cls, on)`, `$attr(el, key, val)`, `$get(el, key)`, `$has(el, cls)`, `$find(root, cls)`, `$style(el, obj)`
- Treetoperasjonar: `$add(parent, ...children)`, `$ins(parent, child, ref)`, `$rm(parent, child)`, `$clear(el)`, `$root()`
- Hendingar og opprydding: `$on(el, evt, fn, opt)` (støttar `tap -> click`-kartlegging og passiv rulleovervaking), `$hub(target, evt, fn)` (delar éin nativ lyttar per mål og hending via `WeakMap + Set`, og koplar frå automatisk når teljaren når null), `$esc(fn)`, `un = $un(un_li, onDone)`
