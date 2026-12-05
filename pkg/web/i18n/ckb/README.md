# @webc.site/web

کتابخانەیەکی زۆر سادە بۆ کردارە بنەڕەتییەکانی DOM لە ناو گەڕۆک، بێ خەرجیی DOMی مەجازی و شیکردنەوەی تەمپلەیت لە کاتی جێبەجێکردن.

هەموو ڕووکارەکان لە دۆخی دروستکردنی [Lynx](https://lynxjs.org/)دا دەتوانرێت لەلایەن [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild)ەوە بە شێوەی خۆکار بگوازرێنەوە بۆ کردارە بنەڕەتییە هاوتاکانی [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx).

## بەکارهێنان

نموونەکە لە [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/web/examples/basic.js)ەوە وەرگیراوە:

```js
import { $add, $attr, $b, $cls, $div, $on, $style, $txt } from '@webc.site/web'
import { clipWrite } from '@webc.site/web/clip.js'

const TEXT = 'https://webc.site'

// ستاتس‌بارێک بە کرداری کۆپیکردن بە کلیک دانەزرێنە و فەنکشنی لابردن بگەڕێنەوە
const mount = (dom) => {
  const root = $div('Copy'),
    btn = $b('Btn'),
    status = $div('Status')

  $txt(btn, 'Copy URL')
  $txt(status, 'Idle')
  $attr(btn, 'role', 'button')
  $style(root, { display: 'flex', gap: '8px' })
  $add(root, btn, status)
  $add(dom, root)

  const unTap = $on(btn, 'tap', async () => {
    await clipWrite(TEXT)
    $cls(root, 'Copy Done')
    $txt(status, 'Copied')
  })

  return () => {
    unTap()
    root.parentNode?.removeChild(root)
  }
}

export default mount
```

## ڕووکارەکان

### دروستکردنی گرێ

فەنکشنەکانی خوارەوە توخمەکانی تەگ پێکدێنن و کاتێک `cls`ی ناسفر دەنێردرێت، `className` دیاری دەکەن:

- `$new(tag, cls)`：توخمێک بە پێی هەر ناوێکی تەگ دروست دەکات
- `$div(cls)`、`$b(cls)`、`$span(cls)`、`$a(cls)`、`$img(cls)`：گرێی ماناداری باو دروست دەکەن
- `$scroll(cls)`：توخمێکی کۆنتەینەری ڕۆڵدان دروست دەکات
- `$root()`：`document.body` دەگەڕێنێتەوە

### کردارەکانی گرێ

- `$txt(el, text)`：`textContent` دیاری دەکات؛ کاتێک `null` یان `undefined` دەنێردرێت، بە زنجیرەیەکی بەتاڵ دەگۆڕێت
- `$cls(el, cls)`：`className`ی توخمەکە دەنووسێتەوە
- `$attr(el, key, val)`：بەهای تایبەتمەندی دەنووسێت؛ کاتێک `val` بریتییە لە `true`، تایبەتمەندییەکی بەتاڵ دەنووسێت، و کاتێک `false`، `null` یان `undefined`ە، تایبەتمەندییەکە دەسڕێتەوە
- `$style(el, style_obj)`：هەم زنجیرەی ستایلی ناوخۆ و هەم تێکەڵکردنی ڕاستەوخۆی ئۆبژەی ستایل پشتگیری دەکات
- `$add(parent, ...child_li)`：بە کۆمەڵ گرێی منداڵ بۆ کۆتایی زیاد دەکات
- `$ins(parent, child, ref)`：گرێی منداڵ پێش گرێی `ref` دادەنێت (کاتێک `ref` نەنێردرێت، بۆ کۆتایی زیاد دەکرێت)
- `$rm(parent, child)`：گرێی منداڵی دیاریکراو لە گرێی باوک دەسڕێتەوە

### گوێگرتن لە ڕووداوەکان

- `$on(el, evt, fn)`：گوێگرێکی ڕووداو بەست دەکات و فەنکشنی دابەستکردن دەگەڕێنێتەوە؛ بۆ یەکگرتنی بەکارهێنان لە پلاتفۆرمە جیاوازەکان، ناوی ڕووداوی `tap` خۆکارانە بۆ `click`ی گەڕۆک دەگوازرێتەوە
- `$esc(fn)`：لە `document.body`دا گوێ لە پەنجەی `Escape` لە `keyup` دەگرێت؛ ئەگەر فۆکەسی ئێستا لەناو `INPUT` یان `TEXTAREA`دا بێت، سەرەتا فۆکەسەکە لادەبات، ئەگەرنا `fn()` جێبەجێ دەکات و فەنکشنی دابەستکردن دەگەڕێنێتەوە

### css و cssLoad

لە `@webc.site/web/css.js`ەوە هانگرنەوە؛ بۆ پێکدانەوەی خۆکاری ستایلی دووبارەنەکراو لە کۆمپۆنێنتە پێکدراوە سەربەخۆکان و هانگرتنەکانی URLی ئۆنلاین بەکاردێن:

- `css(txt, root = document)`：بەپێی ناوەڕۆکی دەق، لە `root`دا دووبارەبوونەوەکان دەسڕێتەوە؛ پێشتر هەوڵ دەدات بە `CSSStyleSheet` و `adoptedStyleSheets` دایبنێت، و ئەگەر پشتگیری نەکرا بە شێوەی لاواز بۆ گرێی `<style>` دەینووسێت
- `cssLoad(url, doc = document)`：بەپێی URLی ستانداردکراو دووبارەبوونەوەکان دەسڕێتەوە و `<link rel="stylesheet">` بۆ `document.head` زیاد دەکات

### clipWrite

لە `@webc.site/web/clip.js`ەوە هانگرنەوە بۆ بانگکردنی `navigator.clipboard.writeText(text)`ی گەڕۆک و نووسینی دەق.

### scrollBind

لە `@webc.site/web/scroll.js`ەوە هانگرنەوە:

- `scrollBind(root, view, inner, bar, si, is_h = false)`：لەسەر `view` و `inner` ڕۆڵبەندی ڤیرتوواڵی `bar` / سایدەری `si` بۆ کاتی هەڵکردن و ڕاکێشان بەست دەکات؛ بە `ResizeObserver` و مایکرۆتاسکەکان قەبارەکان بە شێوەی خۆکار هاوکات دەکات و تۆپلی کۆنترۆڵی `[sync, unmount]` دەگەڕێنێتەوە.
