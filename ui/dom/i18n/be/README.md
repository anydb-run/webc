# Мінімалістычная натыўная бібліятэка прымітываў для Web DOM

Набор інструментаў для натыўных аперацый з DOM у браўзеры, звязвання падзей і ідэмпатэнтнага ачышчэння без залежнасцей ад трэціх бакоў; замяняе напісаны ўручную шаблонны код і сумяшчальны з безгаловым тэставаннем DOM.

## Прыклад выкарыстання

```js
import { $add, $btn, $div, $on, $rm, $txt, $un } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'Пацвердзіць')
$add(box, btn)
$add(dom, box)

const unmount = $un([$on(btn, 'tap', () => {})], () => $rm(dom, box))
```

## Экспартаваныя інтэрфейсы

- Стварэнне вузлоў: `$new(tag, cls)`, `$div(cls)`, `$b(cls)`, `$btn(cls)` (аўтаматычна задае `type="button"`), `$span(cls)`, `$a(cls)`, `$img(cls)`, `$scroll(cls)`
- Чытанне і запіс вузлоў: `$txt(el, text)`, `$cls(el, cls)`, `$toggle(el, cls, on)`, `$attr(el, key, val)`, `$get(el, key)`, `$has(el, cls)`, `$find(root, cls)`, `$style(el, obj)`
- Аперацыі над дрэвам: `$add(parent, ...children)`, `$ins(parent, child, ref)`, `$rm(parent, child)`, `$clear(el)`, `$root()`
- Падзеі і ачышчэнне: `$on(el, evt, fn, opt)` (падтрымлівае адлюстраванне `tap -> click` і пасіўныя слухачы прагорткі), `$hub(target, evt, fn)` (на аснове `WeakMap + Set` агульны адзіны натыўны слухач для падзей па кожнай мэце з аўтаматычным адвязваннем пры дасягненні нуля), `$esc(fn)`, `un = $un(un_li, onDone)`
