# Minimalistinen natiivi Web-DOM-primitiivikirjasto

Työkalukokoelma selaimen natiiveja DOM-operaatioita, tapahtumien sitomista ja idempotenttia siivousta varten ilman kolmansien osapuolten riippuvuuksia. Korvaa käsin kirjoitetun boilerplate-koodin ja toimii headless-DOM-testauksessa.

## Käyttöesimerkki

```js
import { $add, $btn, $div, $on, $rm, $txt, $un } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'Vahvista')
$add(box, btn)
$add(dom, box)

const unmount = $un([$on(btn, 'tap', () => {})], () => $rm(dom, box))
```

## Viedyt rajapinnat

- Solmujen luonti: `$new(tag, cls)`, `$div(cls)`, `$b(cls)`, `$btn(cls)` (asettaa automaattisesti `type="button"`), `$span(cls)`, `$a(cls)`, `$img(cls)`, `$scroll(cls)`
- Solmujen luku ja kirjoitus: `$txt(el, text)`, `$cls(el, cls)`, `$toggle(el, cls, on)`, `$attr(el, key, val)`, `$get(el, key)`, `$has(el, cls)`, `$find(root, cls)`, `$style(el, obj)`
- Puuoperaatiot: `$add(parent, ...children)`, `$ins(parent, child, ref)`, `$rm(parent, child)`, `$clear(el)`, `$root()`
- Tapahtumat ja siivous: `$on(el, evt, fn, opt)` (tukee `tap -> click` -kartoitusta ja passiivista vierityskuuntelua), `$hub(target, evt, fn)` (jakaa `WeakMap + Set` -toteutuksella yhden natiivin kuuntelijan kutakin kohde–tapahtuma-yhdistelmää kohti ja irrottaa sen automaattisesti kuuntelijoiden määrän nollautuessa), `$esc(fn)`, `un = $un(un_li, onDone)`
