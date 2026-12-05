# @webc.site/web

تور كۆرگۈچنىڭ ئەسلى DOM مەشغۇلاتىغا ئائىت ئىنتايىن ئاددىي ئاماللار كىتابخانىسى، ۋيرتۇئال DOM ۋە يۈرۈش ۋاقتىدىكى قېلىپ تەھلىلى سەرپىياتى يوق.

بارلىق ئىنتېرفېيسلار [Lynx](https://lynxjs.org/) قۇرۇلۇش ھالىتىدە [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild) تەرىپىدىن تەڭ كۈچكە ئىگە [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) تۈگۈن ئەسلىي ئامالىلىرىغا ئاپتوماتىك ماسلاشتۇرۇلىدۇ.

## ئىشلىتىش

مىسال [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/web/examples/basic.js) دىن ئېلىندى:

```js
import { $add, $attr, $b, $cls, $div, $on, $style, $txt } from '@webc.site/web'
import { clipWrite } from '@webc.site/web/clip.js'

const TEXT = 'https://webc.site'

// كلىك قىلىپ كۆچۈرۈش ھەرىكىتى بار ھالەت سېپىنى ئورنىتىپ، ئۇنى ئېلىۋېتىش فۇنكسىيەسىنى قايتۇرىدۇ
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

## ئارايۈز

### تۈگۈن ياراتىش

تۆۋەندىكى فۇنكسىيە ماس كېلىدىغان تاق يېزىق ئېلېمېنتىنى يارىتىدۇ ھەمدە كىرگۈزۈلگەن `cls` بوش ئەمەس بولغاندا `className` نى تەڭشەيدۇ:

- `$new(tag, cls)`：خالىغان بەلگە نامى بويىچە ئېلېمېنت يارىتىدۇ
- `$div(cls)`、`$b(cls)`、`$span(cls)`、`$a(cls)`、`$img(cls)`：كۆپ ئىشلىتىلىدىغان مەنىۋى تۈگۈنلەرنى يارىتىش
- $scroll(cls)：ئورالما ئېلېمېنتى يارىتىدۇ
- `$root()`：`document.body` نى قايتۇرىدۇ

### تۈگۈنلەرنى ئىشلىتىش

- `$txt(el, text)`：`textContent` نى تەڭشەيدۇ، `null` ياكى `undefined` كىرگۈزۈلگەندە بوش سۆز قىلىدۇ
- `$cls(el, cls)`：ئېلېمېنتنىڭ `className` سىنى ئالماشتۇرىدۇ
- `$attr(el, key, val)`：سِڭاق قىممىتىنى يېزىش؛ `val` `true` بولغاندا بوش سِڭاق يېزىلىدۇ، `false`، `null` ياكى `undefined` بولغاندا سِڭاق ئۆچۈرۈلىدۇ
- `$style(el, style_obj)`：ئىچكى ستىل سىزىق ھەرپ-بەلگىسى ياكى بىۋاسىتە ستىل ئوبيېكتىنى بىرلەشتۈرۈشنى قوللايدۇ
- `$add(parent, ...child_li)`：ئاتا قوغۇلنىڭ ئاخىرىغا ياچىلىم قوغۇللارنى توپلاپ قوشىدۇ
- `$ins(parent, child, ref)`: `ref` تۈگۈنىدىن بۇرۇن بالى تۈگۈننى قىستۇرىدۇ (`ref` يازىلمىغان بولسا ئاخىرقى ئۇچقا قوشۇلىدۇ)
- `$rm(parent, child)`: ئاتا تۈگۈندىن بېكىتىلگەن بالى تۈگۈننى چىقىرىۋالىدۇ

### ھادىسى مۇئاۋىنى

- `$on(el, evt, fn)`: ھادىسى مۇئاۋىنىنى باغلايدۇ ۋە بىكار قىلىش فۇنكسىيەسىنى قايتۇرىدۇ؛ پلاتفورمىلار ئارىلىقىدا بىردەكلىكنى قولغا كەلتۈرۈش ئۈچۈن `tap` ھادىسى نامى ئاپتوماتىك ھالدا رازېر `click` قىلىپ ئەكسەشتۈرۈلىدۇ
- `$esc(fn)`：`document.body` دا `keyup` نىڭ `Escape` كۇنۇپكىسىنى تىڭشايدۇ؛ ئەگەر نۆۋەتتىكى فوكۇس `INPUT` ياكى `TEXTAREA` ئىچىدە بولسا ئالدى بىلەن فوكۇستىن چىقىرىش ئىجرا قىلىنىدۇ، بولمىسا `fn()` قوزغىتىلىدۇ، ۋە باغلىنىشنى يېشىش فۇنكسىيەسى قايتۇرۇلىدۇ

### css ۋە cssLoad

`@webc.site/web/css.js` دىن ئىمپورت قىلىنىدۇ، مۇستەقىل بولاقلاش ۋە توردىكى URL ئىمپورت قىلىدىغان كومپونېنتلار ئۈچۈن ئاپتوماتىك ئورنىتىلىدىغان تەكرارسىز ئۇسلۇبلارنى تەمىنلەيدۇ：

- `css(txt, root = document)`：`root` نى تېكىست مەزمۇنى بويىچە تەكرارسىز قىلىدۇ، ئالدى بىلەن `CSSStyleSheet` ۋە `adoptedStyleSheets` ئارقىلىق كىرگۈزىدۇ، قوللىمىسا `<style>` تۈگۈنىگە تۆۋەنلىتىپ يازىدۇ
- `cssLoad(url, doc = document)`：نورماللاشتۇرۇلغان URL بويىچە تەكرارسىز قىلىدۇ، `document.head` غا `<link rel="stylesheet">` نى قوشىدۇ

### clipWrite

`@webc.site/web/clip.js` دىن ئىمپورت قىلىنىدۇ، تېكىست يېزىش ئۈچۈن توركۆرگۈنىڭ `navigator.clipboard.writeText(text)` نى چاقىرىدۇ。

### scrollBind

`@webc.site/web/scroll.js` دىن ئىمپورت قىلىنىدۇ：

- `scrollBind(root, view, inner, bar, si, is_h = false)`：`view` ۋە `inner` ئۈستىدە ئۈستىگە كەلگەندە سۆرەيدىغان مەۋھۇم دومىلىما تاياقچە `bar` / سىيرىغۇچ `si` نى باغلايدۇ، `ResizeObserver` ۋە مىكرو ۋەزىپە ئارقىلىق ئۆلچەمنى ئاپتوماتىك ماسلاشتۇرىدۇ، `[sync, unmount]` كونترول كورتېجىنى قايتۇرىدۇ。
