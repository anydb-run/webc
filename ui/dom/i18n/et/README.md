# Minimalistiline natiivne veebi DOM primaaride raamatukogu

Natiivse brauseri DOM-operatsioonide, sündmuste sidumise ja idempotentse puhastamise tööriistade komplekt ilma kolmande isiku sõltuvusteta, mis asendab käsitsi kirjutatud šablonkoodi ja on ühilduv peata DOM testidega.

## Kasutusnäide

```js
import { $add, $btn, $div, $on, $rm, $txt, $un } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'Kinnita')
$add(box, btn)
$add(dom, box)

const unmount = $un([$on(btn, 'tap', () => {})], () => $rm(dom, box))
```

## Ekspordi liides

- Sõlmede loomine: `$new(tag, cls)`, `$div(cls)`, `$b(cls)`, `$btn(cls)` (määrab automaatselt `type="button"`), `$span(cls)`, `$a(cls)`, `$img(cls)`, `$scroll(cls)`
- Sõlmede lugemine ja kirjutamine: `$txt(el, text)`, `$cls(el, cls)`, `$toggle(el, cls, on)`, `$attr(el, key, val)`, `$get(el, key)`, `$has(el, cls)`, `$find(root, cls)`, `$style(el, obj)`
- Puuoperatsioonid: `$add(parent, ...children)`, `$ins(parent, child, ref)`, `$rm(parent, child)`, `$clear(el)`, `$root()`
- Sündmused ja puhastamine: `$on(el, evt, fn, opt)` (toetab `tap -> click` vastendust ja passiivset kerimiskuulamist), `$hub(target, evt, fn)` (põhineb `WeakMap + Set`-il, jagab iga sihtsündmuse kohta ühte natiivset kuulajat ja eemaldab selle automaatselt, kui loendur jõuab nulli), `$esc(fn)`, `un = $un(un_li, onDone)`
