# ئىنتايىن ئاددىي تۇغما Web DOM پرىمىتىپلىرى كۇتۇپخانىسى

ئۈچىنچى تەرەپكە ھېچقانداق تايانمايدىغان، توركۆرگۈنىڭ تۇغما DOM مەشغۇلاتى، ۋەقە باغلاش ۋە قايتا-قايتا ئىجرا قىلغاندا ئوخشاش نەتىجە بېرىدىغان تازىلاش قوراللىرى توپلىمى؛ قولدا يېزىلغان ئۈلگە كودلارنىڭ ئورنىنى باسىدۇ ۋە باشسىز DOM سىناقلىرى بىلەن ماسلىشىدۇ.

## ئىشلىتىش مىسالى

```js
import { $add, $btn, $div, $on, $rm, $txt, $un } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'تەستىقلا')
$add(box, btn)
$add(dom, box)

const unmount = $un([$on(btn, 'tap', () => {})], () => $rm(dom, box))
```

## ئېكسپورت قىلىنغان ئارايۈزلەر

- تۈگۈن قۇرۇش: `$new(tag, cls)`、`$div(cls)`、`$b(cls)`、`$btn(cls)`（`type="button"` نى ئاپتوماتىك تەڭشەيدۇ）、`$span(cls)`、`$a(cls)`、`$img(cls)`、`$scroll(cls)`
- تۈگۈن ئوقۇش-يېزىش: `$txt(el, text)`、`$cls(el, cls)`、`$toggle(el, cls, on)`、`$attr(el, key, val)`、`$get(el, key)`、`$has(el, cls)`、`$find(root, cls)`、`$style(el, obj)`
- دەرەخ مەشغۇلاتلىرى: `$add(parent, ...children)`、`$ins(parent, child, ref)`、`$rm(parent, child)`、`$clear(el)`、`$root()`
- ۋەقە ۋە تازىلاش: `$on(el, evt, fn, opt)`（`tap -> click` ماسلاشتۇرۇشى ۋە پاسسىپ سۈرۈلۈش كۆزىتىشىنى قوللايدۇ）、`$hub(target, evt, fn)`（`WeakMap + Set` ئاساسىدا نىشان بويىچە ۋەقە ئۈچۈن بىرلا تۇغما كۆزىتىشچىنى ئورتاقلىشىپ، سان نۆلگە چۈشكەندە ئاپتوماتىك باغلانمىنى ئېچىۋېتىدۇ）、`$esc(fn)`、`un = $un(un_li, onDone)`
