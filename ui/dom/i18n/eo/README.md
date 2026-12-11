# Minimumisma biblioteko de denaskaj Web-DOM-primitivoj

Ilaro sen dependoj de triaj partioj por denaskaj retumilaj DOM-operacioj, ligado de eventoj kaj idempotenta purigado, kiu anstataŭigas permane skribitan ŝablonkodon kaj kongruas kun senkapa DOM-testado.

## Ekzemplo de uzo

```js
import { $add, $btn, $div, $on, $rm, $txt, $un } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'Konfirmi')
$add(box, btn)
$add(dom, box)

const unmount = $un([$on(btn, 'tap', () => {})], () => $rm(dom, box))
```

## Ekportita interfaco

- Kreado de nodoj:`$new(tag, cls)`、`$div(cls)`、`$b(cls)`、`$btn(cls)`(aŭtomate metanta `type="button"`)、`$span(cls)`、`$a(cls)`、`$img(cls)`、`$scroll(cls)`
- Lego kaj scrivo de nodoj:`$txt(el, text)`、`$cls(el, cls)`、`$toggle(el, cls, on)`、`$attr(el, key, val)`、`$get(el, key)`、`$has(el, cls)`、`$find(root, cls)`、`$style(el, obj)`
- Arbo-operacioj:`$add(parent, ...children)`、`$ins(parent, child, ref)`、`$rm(parent, child)`、`$clear(el)`、`$root()`
- Eventoj kaj purigo:`$on(el, evt, fn, opt)`(subtenanta la korelon `tap -> click` kaj pasivan ruluman aŭskultadon)、`$hub(target, evt, fn)`(bazita sur `WeakMap + Set`, dividanta unu originan aŭskultadon per celo kaj evento, aŭtomate maligante ĝin ĉe nuligo)、`$esc(fn)`、`un = $un(un_li, onDone)`
