# Minimalistisk nativt Web DOM-primitivbibliotek

Verktøysett for nativ DOM-manipulasjon, hendelsesbinding og idempotent opprydding i nettleseren uten avhengigheter til tredjepartsbiblioteker. Erstatter manuelt skrevet mønsterkode og er kompatibelt med headless DOM-testing.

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

- Opprettelse av noder: `$new(tag, cls)`, `$div(cls)`, `$b(cls)`, `$btn(cls)` (setter automatisk `type="button"`), `$span(cls)`, `$a(cls)`, `$img(cls)`, `$scroll(cls)`
- Lesing og skriving av noder: `$txt(el, text)`, `$cls(el, cls)`, `$toggle(el, cls, on)`, `$attr(el, key, val)`, `$get(el, key)`, `$has(el, cls)`, `$find(root, cls)`, `$style(el, obj)`
- Operasjoner på nodetreet: `$add(parent, ...children)`, `$ins(parent, child, ref)`, `$rm(parent, child)`, `$clear(el)`, `$root()`
- Hendelser og opprydding: `$on(el, evt, fn, opt)` (støtter kartlegging fra `tap` til `click` og passiv rulleovervåking), `$hub(target, evt, fn)` (basert på `WeakMap + Set`, deler én nativ lytter per mål-hendelse og avbinder automatisk når referanseantallet når null), `$esc(fn)`, `un = $un(un_li, onDone)`
