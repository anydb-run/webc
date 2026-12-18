# مكتبة بدائية أصلية بسيطة لنماذج DOM الخاصة بالويب

مجموعة أدوات أصلية للمتصفح لمعالجة DOM وربط الأحداث والتنظيف المتساوي النتيجة دون أي اعتماديات خارجية، تغني عن كتابة الشيفرة النموذجية يدويًا وتدعم اختبارات DOM بدون واجهة.

## مثال على الاستخدام

```js
import { $add, $btn, $div, $on, $rm, $txt, $un } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'تأكيد')
$add(box, btn)
$add(dom, box)

const unmount = $un([$on(btn, 'tap', () => {})], () => $rm(dom, box))
```

## واجهة التصدير

- إنشاء العقد: `$new(tag, cls)`、`$div(cls)`、`$b(cls)`、`$btn(cls)`（يضبط تلقائيًا `type="button"`）、`$span(cls)`、`$a(cls)`、`$img(cls)`、`$scroll(cls)`
- قراءة/كتابة العقد: `$txt(el, text)`、`$cls(el, cls)`、`$toggle(el, cls, on)`、`$attr(el, key, val)`、`$get(el, key)`、`$has(el, cls)`、`$find(root, cls)`、`$style(el, obj)`
- عمليات الشجرة: `$add(parent, ...children)`、`$ins(parent, child, ref)`、`$rm(parent, child)`、`$clear(el)`、`$root()`
- الأحداث والتنظيف: `$on(el, evt, fn, opt)`（يدعم تعيين `tap -> click` والاستماع السلبي للتمرير）、`$hub(target, evt, fn)`（يعتمد على `WeakMap + Set` لمشاركة مستمع أصلي واحد لكل هدف/حدث وإلغاء الربط تلقائيًا عند عودة العداد إلى الصفر）、`$esc(fn)`、`un = $un(un_li, onDone)`
