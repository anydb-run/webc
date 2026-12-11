# Pustaka primitif DOM Web native yang minimalis

Kumpulan alat operasi DOM native peramban, pengikatan peristiwa, dan pembersihan idempoten tanpa dependensi pihak ketiga, menggantikan kode boilerplate buatan tangan dan kompatibel dengan pengujian DOM headless.

## Contoh penggunaan

```js
import { $add, $btn, $div, $on, $rm, $txt, $un } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'Konfirmasi')
$add(box, btn)
$add(dom, box)

const unmount = $un([$on(btn, 'tap', () => {})], () => $rm(dom, box))
```

## Antarmuka yang diekspor

- Pembuatan node: `$new(tag, cls)`, `$div(cls)`, `$b(cls)`, `$btn(cls)` (otomatis mengatur `type="button"`), `$span(cls)`, `$a(cls)`, `$img(cls)`, `$scroll(cls)`
- Pembacaan dan penulisan node: `$txt(el, text)`, `$cls(el, cls)`, `$toggle(el, cls, on)`, `$attr(el, key, val)`, `$get(el, key)`, `$has(el, cls)`, `$find(root, cls)`, `$style(el, obj)`
- Operasi pohon: `$add(parent, ...children)`, `$ins(parent, child, ref)`, `$rm(parent, child)`, `$clear(el)`, `$root()`
- Peristiwa dan pembersihan: `$on(el, evt, fn, opt)` (mendukung pemetaan `tap -> click` dan pendengaran guliran pasif), `$hub(target, evt, fn)` (berbasis `WeakMap + Set` untuk berbagi satu pendengar native per peristiwa berdasarkan target dan otomatis melepas ikatan saat kembali ke nol), `$esc(fn)`, `un = $un(un_li, onDone)`
