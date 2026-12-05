# @webc.site/web

براؤزر کے نیتیجی DOM کے لیے انتہائی سادہ آپریشن پرائمریٹ لائبریری، جس میں ورچوئل DOM اور رن ٹائم ٹیمپلیٹ پارسنگ کا کوئی اضافی بوجھ نہیں۔

تمام انٹرفیس کو [Lynx](https://lynxjs.org/) کے بلڈ موڈ میں [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild) کے ذریعے خودکار طور پر مساوی [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) نوڈ پرائمریٹس میں میپ کیا جا سکتا ہے۔

## استعمال

ڈیمو [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/web/examples/basic.js) سے لیا گیا ہے:

```js
import { $add, $attr, $b, $cls, $div, $on, $style, $txt } from '@webc.site/web'
import { clipWrite } from '@webc.site/web/clip.js'

const TEXT = 'https://webc.site'

// کلک کرکے کاپی کرنے کے عمل کے ساتھ اسٹیٹس بار منسلک کریں اور اَن ماؤنٹ فنکشن واپس کریں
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

## انٹرفیس

### نوڈز کی تخلیق

درج ذیل فنکشنز متعلقہ ٹیگ عناصر تخلیق کرتے ہیں، اور اگر `cls` غیر خالی ہو تو `className` مقرر کرتے ہیں:

- `$new(tag, cls)`： کسی بھی ٹیگ نام کے مطابق عنصر تخلیق کریں
- `$div(cls)`، `$b(cls)`، `$span(cls)`، `$a(cls)`، `$img(cls)`： عام استعمال کے سیمینٹک نوڈز تخلیق کریں
- `$scroll(cls)`： اسکرول کرنے والا کنٹینر عنصر تخلیق کریں
- `$root()`： `document.body` واپس کریں

### نوڈز کے آپریشنز

- `$txt(el, text)`： `textContent` مقرر کریں؛ `null` یا `undefined` پاس کرنے پر اسے خالی اسٹرنگ پر سیٹ کریں
- `$cls(el, cls)`： عنصر کا `className` اوور رائٹ کریں
- `$attr(el, key, val)`： ایٹریبیوٹ کی قدر لکھیں؛ اگر `val`، `true` ہو تو خالی ایٹریبیوٹ لکھیں، اور اگر `false`، `null` یا `undefined` ہو تو ایٹریبیوٹ ہٹا دیں
- `$style(el, style_obj)`： ان لائن اسٹائل اسٹرنگز یا براہِ راست اسٹائل آبجیکٹس کو مکس کرنے کی سہولت دیتا ہے
- `$add(parent, ...child_li)`： آخر میں بچوں کے نوڈز کا مجموعہ شامل کریں
- `$ins(parent, child, ref)`： `ref` نوڈ کے پہلے بچہ نوڈ داخل کریں (اگر `ref` نہ دیا جائے تو آخر میں شامل ہو جاتا ہے)
- `$rm(parent, child)`： والد نوڈ سے مخصوص بچہ نوڈ ہٹا دیں

### ایونٹ لسننگ

- `$on(el, evt, fn)`： ایونٹ لسنر بائنڈ کریں اور اَن بائنڈ فنکشن واپس کریں؛ کراس-پلیٹ فارم یکسانیت کے لیے ایونٹ نام `tap` خودکار طور پر براؤزر کے `click` میں میپ ہو جاتا ہے
- `$esc(fn)`： `document.body` پر `keyup` ایونٹ کے ذریعے `Escape` کلید لسن کریں؛ اگر فی الحال فوکس `INPUT` یا `TEXTAREA` کے اندر ہو تو پہلے آف فوکس عمل انجام دے، بصورتِ دیگر `fn()` کو ٹرگر کریں، اور اَن بائنڈ فنکشن واپس کریں

### css اور cssLoad

`@webc.site/web/css.js` سے امپورٹ کریں؛ یہ الگ سے پیکج کیے گئے اور آن لائن URL کے ذریعے امپورٹ کیے گئے کمپوننٹس کے لیے ڈیپلیکیٹ اسٹائلز کو خودکار طور پر منسلک اور ختم کرنے کے لیے استعمال ہوتا ہے:

- `css(txt, root = document)`： متن کی بنیاد پر `root` میں ڈیپلیکیٹس ختم کریں؛ ترجیحًا `CSSStyleSheet` اور `adoptedStyleSheets` کے ذریعے انجیکٹ کریں، اور اگر یہ سپورٹ نہ ہو تو `<style>` نوڈ میں لکھیں
- `cssLoad(url, doc = document)`： نارملائزڈ URL کی بنیاد پر ڈیپلیکیٹس ختم کریں اور `document.head` میں `<link rel="stylesheet">` شامل کریں

### clipWrite

`@webc.site/web/clip.js` سے امپورٹ کریں؛ براؤزر کے `navigator.clipboard.writeText(text)` کو کال کرکے متن لکھیں۔

### scrollBind

`@webc.site/web/scroll.js` سے امپورٹ کریں:

- `scrollBind(root, view, inner, bar, si, is_h = false)`： `view` اور `inner` پر ہور اور ڈریگ کرنے والے ورچوئل اسکرول بار `bar` / سلکر `si` بائنڈ کریں؛ `ResizeObserver` اور مائیکرو ٹاسکس کے ذریعے سائز خودکار طور پر سنکرونائز کریں، اور کنٹرول ٹیپل `[sync, unmount]` واپس کریں۔
