# انتہائی سادہ قدرتی ویب DOM بنیادی عملیات لائبریری

بغیر کسی تھرڈ پارٹی انحصار کے براؤزر کی قدرتی DOM آپریشنز، ایونٹ بائنڈنگ اور پوٹرینٹ کلیئرنس ٹول سیٹ، جو دستی سانپل کوڈ کی جگہ لیتا ہے اور ہیڈلیس DOM ٹیسٹنگ کے ساتھ مطابقت رکھتا ہے۔

## استعمال کی مثال

```js
import { $add, $btn, $div, $on, $rm, $txt, $un } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'تصدیق')
$add(box, btn)
$add(dom, box)

const unmount = $un([$on(btn, 'tap', () => {})], () => $rm(dom, box))
```

## ایکسپورٹ انٹرفیس

- نوڈ تخلیق: `$new(tag, cls)`، `$div(cls)`، `$b(cls)`، `$btn(cls)` (خودکار طور پر `type="button"` مقرر کرتا ہے)، `$span(cls)`، `$a(cls)`، `$img(cls)`، `$scroll(cls)`
- نوڈ پڑھنا اور لکھنا: `$txt(el, text)`، `$cls(el, cls)`، `$toggle(el, cls, on)`، `$attr(el, key, val)`، `$get(el, key)`، `$has(el, cls)`، `$find(root, cls)`، `$style(el, obj)`
- درخت نما آپریشنز: `$add(parent, ...children)`، `$ins(parent, child, ref)`، `$rm(parent, child)`، `$clear(el)`، `$root()`
- ایونٹس اور کلیئرنس: `$on(el, evt, fn, opt)` (`tap -> click` میپنگ اور پیسو اسکرول لسننگ کی حمایت کرتا ہے)، `$hub(target, evt, fn)` (`WeakMap + Set` پر مبنی، ہدف کے لحاظ سے ایونٹ پر مشترکہ واحد قدرتی لسنر شیئر کرتا ہے اور صفر ہونے پر خودکار ان بائنڈ ہو جاتا ہے)، `$esc(fn)`، `un = $un(un_li, onDone)`
