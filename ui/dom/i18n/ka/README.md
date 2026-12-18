# მინიმალისტური ნეტივი Web DOM პრიმიტივების ბიბლიოთეკა

მესამე მხარის დამოკიდებულების გარეშე ბრაუზერის ნეტივი DOM ოპერაციების, მოვლენების მიბმისა და იდემპოტენტური გასუფთავების ინსტრუმენტების ნაკრები, რომელიც ცვლის ხელით დაწერილ შაბლონურ კოდს და თავსებადია headless DOM ტესტირებასთან.

## გამოყენების მაგალითი

```js
import { $add, $btn, $div, $on, $rm, $txt, $un } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'დადასტურება')
$add(box, btn)
$add(dom, box)

const unmount = $un([$on(btn, 'tap', () => {})], () => $rm(dom, box))
```

## ექსპორტირებული ინტერფეისები

- კვანძების შექმნა: `$new(tag, cls)`, `$div(cls)`, `$b(cls)`, `$btn(cls)` (ავტომატურად აყენებს `type="button"`-ს), `$span(cls)`, `$a(cls)`, `$img(cls)`, `$scroll(cls)`
- კვანძების კითხვა/წერა: `$txt(el, text)`, `$cls(el, cls)`, `$toggle(el, cls, on)`, `$attr(el, key, val)`, `$get(el, key)`, `$has(el, cls)`, `$find(root, cls)`, `$style(el, obj)`
- ხისებრი ოპერაციები: `$add(parent, ...children)`, `$ins(parent, child, ref)`, `$rm(parent, child)`, `$clear(el)`, `$root()`
- მოვლენები და გასუფთავება: `$on(el, evt, fn, opt)` (მხარს უჭერს `tap -> click` ასახვას და პასიური სქროლის მოსმენას), `$hub(target, evt, fn)` (`WeakMap + Set`-ზე დაფუძნებული, სამიზნე მოვლენის მიხედვით იზიარებს ერთ ნეტივ მსმენელს და ნულამდე დაწევისას ავტომატურად ხსნის მიბმას), `$esc(fn)`, `un = $un(un_li, onDone)`
