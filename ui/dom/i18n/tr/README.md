# Minimalist yerel Web DOM ilkel kütüphanesi

Üçüncü taraf bağımlılığı olmayan, tarayıcı yerel DOM işlemleri, olay bağlama ve idempotent temizleme araç seti; elle yazılan şablon kodların yerini alır ve headsiz DOM testleriyle uyumludur.

## Kullanım örnekleri

```js
import { $add, $btn, $div, $on, $rm, $txt, $un } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'Onayla')
$add(box, btn)
$add(dom, box)

const unmount = $un([$on(btn, 'tap', () => {})], () => $rm(dom, box))
```

## Dışa aktarılan arayüzler

- Düğüm oluşturma: `$new(tag, cls)`, `$div(cls)`, `$b(cls)`, `$btn(cls)` (otomatik olarak `type="button"` ayarlar), `$span(cls)`, `$a(cls)`, `$img(cls)`, `$scroll(cls)`
- Düğüm okuma/yazma: `$txt(el, text)`, `$cls(el, cls)`, `$toggle(el, cls, on)`, `$attr(el, key, val)`, `$get(el, key)`, `$has(el, cls)`, `$find(root, cls)`, `$style(el, obj)`
- Ağaç yapısı işlemleri: `$add(parent, ...children)`, `$ins(parent, child, ref)`, `$rm(parent, child)`, `$clear(el)`, `$root()`
- Olaylar ve temizleme: `$on(el, evt, fn, opt)` (`tap -> click` eşlemesini ve pasif kaydırma dinlemeyi destekler), `$hub(target, evt, fn)` (`WeakMap + Set` tabanlı, hedefe göre olayları paylaşan tek bir yerel dinleyici kullanır ve sıfırlandığında otomatik olarak bağını koparır), `$esc(fn)`, `un = $un(un_li, onDone)`
