# کتێبخانەیەکی زۆر سادە و ڕەسەن بۆ پریمیتڤەکانی Web DOM

کۆمەڵێک ئامرازی ڕەسەنی پەڕەگەڕ بۆ کارکردن بە DOM، بەستنی ڕووداو و پاککردنەوەی هێز‌هاوتا، بێ هیچ پشتبەستنێک بە لایەنی سێیەم؛ جێگرتنەوەی کۆدی نموونەیی دەست‌نووس و سازگار لەگەڵ تاقیکردنەوەی DOMی بێ‌سەر.

## نموونەی بەکارهێنان

```js
import { $add, $btn, $div, $on, $rm, $txt, $un } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'دڵنیام')
$add(box, btn)
$add(dom, box)

const unmount = $un([$on(btn, 'tap', () => {})], () => $rm(dom, box))
```

## ڕووکارە هەناردەکراوەکان

- دروستکردنی نۆد: `$new(tag, cls)`، `$div(cls)`، `$b(cls)`، `$btn(cls)` (بە شێوەی خۆکار `type="button"` دادەنێت)، `$span(cls)`، `$a(cls)`، `$img(cls)`، `$scroll(cls)`
- خوێندنەوە و نووسینی نۆد: `$txt(el, text)`، `$cls(el, cls)`، `$toggle(el, cls, on)`، `$attr(el, key, val)`، `$get(el, key)`، `$has(el, cls)`، `$find(root, cls)`، `$style(el, obj)`
- کارکردن لەگەڵ دار: `$add(parent, ...children)`، `$ins(parent, child, ref)`، `$rm(parent, child)`، `$clear(el)`، `$root()`
- ڕووداو و پاککردنەوە: `$on(el, evt, fn, opt)` (پشتگیری لە نەخشاندنی `tap -> click` و گوێگرتنی پاسیڤی ڕۆڵان)، `$hub(target, evt, fn)` (بە پشتبەستن بە `WeakMap + Set`، یەک گوێگرەوەی ڕەسەن بۆ ڕووداوە هاوبەشەکانی ئامانج بەکار دەهێنێت و کاتێک ژمارە دەگەڕێتەوە سفر، خۆکارانە دەبەستێتەوە)، `$esc(fn)`، `un = $un(un_li, onDone)`
