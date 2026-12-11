# Նվազագույն բնիկ Web DOM պրիմիտիվների գրադարան

Երրորդ կողմի կախվածություններից զերծ բրաուզերի բնիկ DOM-ի գործողությունների, իրադարձությունների կապման և պաուտենտային մաքրման գործիքների հավաքածու, որը փոխարինում է ձեռքով գրվող կրկնվող կոդին և համատեղելի է առանց գլխավոր DOM-ի թեստավորման հետ։

## Օգտագործման օրինակ

```js
import { $add, $btn, $div, $on, $rm, $txt, $un } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'Հաստատել')
$add(box, btn)
$add(dom, box)

const unmount = $un([$on(btn, 'tap', () => {})], () => $rm(dom, box))
```

## Արտահանվող ինտերֆեյսներ

- Հանգույցների ստեղծում՝ `$new(tag, cls)`, `$div(cls)`, `$b(cls)`, `$btn(cls)` (ավտոմատ սահմանում է `type="button"`), `$span(cls)`, `$a(cls)`, `$img(cls)`, `$scroll(cls)`
- Հանգույցների կարդացում և գրում՝ `$txt(el, text)`, `$cls(el, cls)`, `$toggle(el, cls, on)`, `$attr(el, key, val)`, `$get(el, key)`, `$has(el, cls)`, `$find(root, cls)`, `$style(el, obj)`
- Ծառային գործողություններ՝ `$add(parent, ...children)`, `$ins(parent, child, ref)`, `$rm(parent, child)`, `$clear(el)`, `$root()`
- Իրադարձություններ և մաքրում՝ `$on(el, evt, fn, opt)` (աջակցում է `tap -> click` համապատասխանեցմանը և պասիվ սահքի լսարաններին), `$hub(target, evt, fn)` (հիմնված է `WeakMap + Set`-ի վրա՝ ըստ թիրախի և իրադարձության մեկ բնիկ լսարանի կիսմամբ, զրոյացման դեպքում ավտոմատ անկապակցվում է), `$esc(fn)`, `un = $un(un_li, onDone)`
