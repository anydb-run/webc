# Минималь натив Web DOM примитивлары китапханәсе

Өченче як бәйлелекләреннән азат браузерның натив DOM операцияләре, вакыйгаларны бәйләү һәм идемпотент чистарту кораллары җыелмасы; кулдан язылган шаблон кодны алыштыра һәм башсыз DOM сынаулары белән туры килә.

## Куллану мисалы

```js
import { $add, $btn, $div, $on, $rm, $txt, $un } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'Раслау')
$add(box, btn)
$add(dom, box)

const unmount = $un([$on(btn, 'tap', () => {})], () => $rm(dom, box))
```

## Экспортланган интерфейслар

- Төеннәр булдыру: `$new(tag, cls)`, `$div(cls)`, `$b(cls)`, `$btn(cls)` (`type="button"` автоматик рәвештә билгеләнә), `$span(cls)`, `$a(cls)`, `$img(cls)`, `$scroll(cls)`
- Төеннәрне уку һәм язу: `$txt(el, text)`, `$cls(el, cls)`, `$toggle(el, cls, on)`, `$attr(el, key, val)`, `$get(el, key)`, `$has(el, cls)`, `$find(root, cls)`, `$style(el, obj)`
- Агач операцияләре: `$add(parent, ...children)`, `$ins(parent, child, ref)`, `$rm(parent, child)`, `$clear(el)`, `$root()`
- Вакыйгалар һәм чистарту: `$on(el, evt, fn, opt)` (`tap -> click` туры китерүен һәм пассив скроллауны тыңлауны хуплый), `$hub(target, evt, fn)` (`WeakMap + Set` нигезендә һәр максат-вакыйга өчен бер генә натив тыңлаучыны уртаклаша һәм счётчик нульгә төшкәндә автоматик рәвештә бәйләнешне өзә), `$esc(fn)`, `un = $un(un_li, onDone)`
