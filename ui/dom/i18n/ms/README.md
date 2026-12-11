# Pustaka primitif DOM Web asli yang minimal

Set alat operasi DOM asli pelayar, pengikatan peristiwa dan pembersihan idempoten tanpa kebergantungan pihak ketiga, menggantikan kod boilerplate tulisan tangan dan serasi dengan ujian DOM tanpa kepala.

## Contoh penggunaan

```js
import { $add, $btn, $div, $on, $rm, $txt, $un } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'Sahkan')
$add(box, btn)
$add(dom, box)

const unmount = $un([$on(btn, 'tap', () => {})], () => $rm(dom, box))
```

## Antara muka eksport

- Penciptaan nod: `$new(tag, cls)`, `$div(cls)`, `$b(cls)`, `$btn(cls)` (menetapkan `type="button"` secara automatik), `$span(cls)`, `$a(cls)`, `$img(cls)`, `$scroll(cls)`
- Pembacaan dan penulisan nod: `$txt(el, text)`, `$cls(el, cls)`, `$toggle(el, cls, on)`, `$attr(el, key, val)`, `$get(el, key)`, `$has(el, cls)`, `$find(root, cls)`, `$style(el, obj)`
- Operasi pepohon: `$add(parent, ...children)`, `$ins(parent, child, ref)`, `$rm(parent, child)`, `$clear(el)`, `$root()`
- Peristiwa dan pembersihan: `$on(el, evt, fn, opt)` (menyokong pemetaan `tap -> click` dan pendengaran tatalan pasif), `$hub(target, evt, fn)` (berdasarkan `WeakMap + Set` untuk berkongsi satu pendengar asli tunggal bagi peristiwa mengikut sasaran dan menyahikat secara automatik apabila kiraan kembali sifar), `$esc(fn)`, `un = $un(un_li, onDone)`
