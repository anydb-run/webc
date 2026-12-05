# @webc.site/web

مكتبة بدائية فائقة البساطة للتعامل المباشر مع DOM في المتصفح، دون أي تكلفة إضافية من الـ DOM الافتراضي أو تحليل القوالب أثناء التشغيل.

يمكن لـ [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild) تلقائيًا ربط جميع الواجهات البرمجية في وضع البناء الخاص بـ [Lynx](https://lynxjs.org/) بالبدائل الأولية المكافئة في [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx).

## استخدام

عرض توضيحي من [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/web/examples/basic.js):

```js
import { $add, $attr, $b, $cls, $div, $on, $style, $txt } from '@webc.site/web'
import { clipWrite } from '@webc.site/web/clip.js'

const TEXT = 'https://webc.site'

// تثبيت شريط الحالة مع إجراء النقر للنسخ وإرجاع دالة إلغاء التثبيت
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

## الواجهة البرمجية

### إنشاء العقدة

تُنشئ الدوال التالية عناصر الوسوم المقابلة، وتُعيّن `className` عند تمرير `cls` غير فارغ:

- `$new(tag, cls)`：تنشئ عنصرًا بناءً على أي اسم وسم
- `$div(cls)`、`$b(cls)`、`$span(cls)`、`$a(cls)`、`$img(cls)`：تنشئ عناصر دلالية شائعة الاستخدام
- `$scroll(cls)`：تنشئ عنصر حاوية قابلة للتمرير
- `$root()`：تُرجع `document.body`

### عمليات العقد

- `$txt(el, text)`：تُعيّن `textContent`، وعند تمرير `null` أو `undefined` تُفرغ السلسلة النصية
- `$cls(el, cls)`：تُعيد كتابة `className` للعنصر
- `$attr(el, key, val)`：يكتب قيمة الخاصية؛ عندما تكون `val` هي `true`، يتم كتابة خاصية فارغة، وعندما تكون `false` أو `null` أو `undefined`، تتم إزالة الخاصية
- `$style(el, style_obj)`：يدعم سلاسل الأنماط المضمنة أو دمج كائنات الأنماط مباشرةً
- `$add(parent, ...child_li)`：إضافة مجموعة من العقد الفرعية دفعة واحدة إلى النهاية
- `$ins(parent, child, ref)`：يُدرج عقدة فرعية قبل العقدة `ref` (عند حذف `ref`، تُضاف في النهاية)
- `$rm(parent, child)`：يزيل العقدة الفرعية المحددة من العقدة الأب

### الاستماع إلى الأحداث

- `$on(el, evt, fn)`：يربط مستمع الأحداث ويعيد دالة لإلغاء الربط؛ ولتحقيق التوحيد عبر المنصات، يتم ربط اسم الحدث `tap` تلقائيًا بحدث `click` في المتصفح
- $esc(fn): يُراقب مفتاح `Escape` ضمن حدث `keyup` في `document.body`؛ إذا كان التركيز حاليًا داخل عنصر `INPUT` أو `TEXTAREA`، يتم أولاً تنفيذ فقدان التركيز، وإلا يتم استدعاء `fn()`، مع إرجاع دالة إلغاء الربط.

### CSS وcssLoad

استيراد من `@webc.site/web/css.js`، لتجميع مستقل وتحميل تلقائي وإزالة تكرار الأنماط للمكونات المستوردة عبر URL عبر الإنترنت:

- `css(txt, root = document)`：إزالة العناصر المكررة من `root` بناءً على محتوى النص، مع إعطاء الأولوية للحقن عبر `CSSStyleSheet` و`adoptedStyleSheets`، وفي حال عدم الدعم يتم الرجوع إلى الكتابة داخل عقدة `<style>`
- `cssLoad(url, doc = document)`：إزالة التكرارات بناءً على URL موحّد، وإضافة عنصر `<link rel="stylesheet">` إلى `document.head`

### clipWrite

استيراد من `@webc.site/web/clip.js`، ثم استدعاء `navigator.clipboard.writeText(text)` في المتصفح لكتابة النص.

### scrollBind

استيراد من `@webc.site/web/scroll.js`:

- `scrollBind(root, view, inner, bar, si, is_h = false)`：يربط شريط التمرير الافتراضي `bar` / منزلق التمرير `si` عند التمرير فوق `view` و`inner`، ويُزامن الأبعاد تلقائيًا عبر `ResizeObserver` والمهام المصغرة، ويُرجع زوج التحكم `[sync, unmount]`.
