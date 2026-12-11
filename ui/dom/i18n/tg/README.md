# Китобхонаи примитивҳои аслии Web DOM

Маҷмӯаи абзорҳои аслии браузерӣ барои коркарди DOM, пайваст кардани ҳодисаҳо ва тозакунии идемпотентӣ бе ягон вобастагии тарафи сеюм, ки рамзи намунавии дастнависро иваз мекунад ва бо санҷишҳои DOM-и сарнок мутобиқ аст.

## Мисоли истифода

```js
import { $add, $btn, $div, $on, $rm, $txt, $un } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'Тасдиқ')
$add(box, btn)
$add(dom, box)

const unmount = $un([$on(btn, 'tap', () => {})], () => $rm(dom, box))
```

## Интерфейсҳои содиршаванда

- Эҷоди гиреҳҳо: `$new(tag, cls)`, `$div(cls)`, `$b(cls)`, `$btn(cls)` (автоматӣ `type="button"`-ро муқаррар мекунад), `$span(cls)`, `$a(cls)`, `$img(cls)`, `$scroll(cls)`
- Хондан ва навиштани гиреҳҳо: `$txt(el, text)`, `$cls(el, cls)`, `$toggle(el, cls, on)`, `$attr(el, key, val)`, `$get(el, key)`, `$has(el, cls)`, `$find(root, cls)`, `$style(el, obj)`
- Амалиётҳои дарахтӣ: `$add(parent, ...children)`, `$ins(parent, child, ref)`, `$rm(parent, child)`, `$clear(el)`, `$root()`
- Ҳодисаҳо ва тозакунӣ: `$on(el, evt, fn, opt)` (дастгирии табдили `tap -> click` ва шунидани пассивии скролл), `$hub(target, evt, fn)` (дар асоси `WeakMap + Set` як шунавандаи аслиро барои ҳодисаҳои ҳадаф муштарак мекунад ва ҳангоми ба сифр расидан худкор ҷудо мешавад), `$esc(fn)`, `un = $un(un_li, onDone)`
