# Minimalistische native Web-DOM-Primitivbibliothek

Ein Toolset für native Browser-DOM-Operationen, Ereignisbindung und idempotente Bereinigung ohne Abhängigkeiten von Drittanbietern – ersetzt handgeschriebenen Boilerplate-Code und ist mit Headless-DOM-Tests kompatibel.

## Anwendungsbeispiel

```js
import { $add, $btn, $div, $on, $rm, $txt, $un } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'Bestätigen')
$add(box, btn)
$add(dom, box)

const unmount = $un([$on(btn, 'tap', () => {})], () => $rm(dom, box))
```

## Exportierte Schnittstellen

- Knotenerstellung: `$new(tag, cls)`, `$div(cls)`, `$b(cls)`, `$btn(cls)` (setzt automatisch `type="button"`), `$span(cls)`, `$a(cls)`, `$img(cls)`, `$scroll(cls)`
- Knoten lesen/schreiben: `$txt(el, text)`, `$cls(el, cls)`, `$toggle(el, cls, on)`, `$attr(el, key, val)`, `$get(el, key)`, `$has(el, cls)`, `$find(root, cls)`, `$style(el, obj)`
- Baumoperationen: `$add(parent, ...children)`, `$ins(parent, child, ref)`, `$rm(parent, child)`, `$clear(el)`, `$root()`
- Ereignisse und Bereinigung: `$on(el, evt, fn, opt)` (unterstützt die Zuordnung `tap -> click` sowie passive Scroll-Listener), `$hub(target, evt, fn)` (teilt über `WeakMap + Set` einen einzigen nativen Listener pro Zielereignis und hebt ihn automatisch auf, sobald der Zähler auf null steht), `$esc(fn)`, `un = $un(un_li, onDone)`
