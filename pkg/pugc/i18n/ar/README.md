# الترجمة المتجانسة لـ Pug وتحديثات DOM التزايدية

تُترجم قوالب Pug إلى دالة عرض HTML للجهة الخلفية ووحدات تحديث دقيقة لـ DOM للجهة الأمامية. لا تتضمن النواتج الخاصة بالمتصفح محلل Pug، بل تعتمد فقط على وقت تشغيل خفيف.

## الاستخدام

العرض التوضيحي مأخوذ من [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/pugc/examples/basic.js):

```js
import { domCompile } from '@webc.site/pugc'
import { ssrCompile } from '@webc.site/pugc/ssr.js'

// يُنشئ نفس قالب Pug في الوقت نفسه HTML للجهة الخلفية ووحدة تحديث تزايدية للمتصفح
const src = [
    '- const [title, item_li] = p',
    'section.Card',
    '  h1= title',
    '  ul',
    '    each item in item_li',
    '      li= item'
  ].join('\n'),
  render = ssrCompile(src)

console.log(render(['مكوّن', ['A', 'B']]))
console.log(domCompile(src).split('\n')[0])
```

## الواجهات البرمجية

### ssrCompile

استورد `ssrCompile` و`ssrCompileFile` من `@webc.site/pugc/ssr.js`.

- `ssrCompile(src, filename = 'tpl.pug', basedir = '', param_li = ['p', 's', 'c', 'h'])` تُترجم شفرة Pug المصدرية وتُرجع دالة عرض بصيغة `(...args) => html`. يُستخدم `filename` لتحليل مسارات `include` النسبية، و`basedir` هو الدليل الأساسي للمسارات المتضمنة، بينما تحدد `param_li` أسماء معاملات دالة العرض.
- `ssrCompileFile(file_path, basedir = '', param_li = ['p', 's', 'c', 'h'])` تقرأ ملف القالب مباشرةً وتُترجمه، ويُستخدم دليل القالب نفسه عندما يكون `basedir` فارغًا.
- القيمة الافتراضية هي `['p', 's', 'c', 'h']`، ويمكن استخراج بيانات الصفحة داخل القالب باستخدام `- const [...] = p`. تُحوَّل النصوص والسمات الديناميكية تلقائيًا، بينما تُخرج `!=` محتوى HTML خامًا. تدعم الوسوم والسمات والشروط و`each` و`include`.
- تعتمد الدالة المُولَّدة فقط على دوال المساعدة في وقت التشغيل، ولا تُحمّل وحدة Pug. عند فشل تحليل القالب تُرمى `ERR_PUGC_PARSE`، وعند مواجهة نوع عقدة غير مدعوم حاليًا تُرمى `ERR_PUGC_UNSUPPORTED`.

### domCompile

استورد `domCompile` و`domCompileFile` من نقطة الدخول الافتراضية `@webc.site/pugc`.

- `domCompile(src, filename = 'tpl.pug', basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` تُترجم إلى سلسلة نصية لوحدة ESM مستقلة. يُستخدم `filename` و`basedir` لتحليل `include`، بينما تحدد `rt_spec` موصِف وحدة وقت التشغيل، وتحدد `param_sig` توقيع معاملات الدالة المصدَّرة افتراضيًا من الوحدة.
- تُصدَّر الوحدة افتراضيًا الدالة `(p, s, c, h) => [frag, node_li, patch, unmount]`. يمثل `frag` جزء مستند يمكن إدراجه مباشرةً في الصفحة، ويمثل `node_li` العقد الهيكلية الثابتة، وتُحدّث `patch(...args)` النصوص والسمات والشروط والقوائم في مكانها، بينما تُنظّف `unmount()` العقد الفرعية.
- `domCompileFile(file_path, basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` تقرأ ملف القالب وتُترجمه، ويُستخدم دليل القالب نفسه عندما يكون `basedir` فارغًا.
- بعد ترجمة القوائم، تُعاد استخدام العقد بناءً على المفتاح؛ لا يوجد DOM افتراضي، إذ يستورد وقت التشغيل دوال المساعدة فقط.

### pugAstParse وpugFileParse

استورد `pugAstParse` و`pugFileParse` من `@webc.site/pugc/parse.js`.

- `pugAstParse(src, filename = 'tpl.pug', basedir = '')` تحلل سلسلة الشفرة المصدرية وتوسّع `include` عبر `pug-load`، ثم تُرجع شجرة AST مسطحة لـ Pug. عند فشل التحليل يُرمى `[ERR_PUGC_PARSE, filename, message]`.
- `pugFileParse(file_path, basedir = '')` تقرأ ملف القالب وتحلله، ويُستخدم دليل القالب نفسه بواسطة `pug-load` عندما يكون `basedir` فارغًا.

### أدوات مساعدة للسمات والشروط

استورد من `@webc.site/pugc/attr.js`:

- `htmlEsc(val)`: تحويل نصوص HTML وقيم السمات (escape).
- `attrHtml(name, val)`: تُنشئ جزءًا واحدًا من سمة HTML. تُرجع سلسلة فارغة للقيم `null` و`undefined` و`false`، وتُخرج اسم السمة فقط للقيمة `true`، بينما تُحوَّل القيم الأخرى وتُكتب بين علامتي اقتباس مزدوجة.
- `attrParts(attr_li = [], strip_key = false)`: تُقسّم قائمة السمات `{ name, val }` إلى أجزاء ثابتة وتعبيرات ديناميكية، وتُرجع `[parts, dynamic_class_li]` مع الحفاظ على ترتيب السمات. تُتجاهل `strip_key` سمة `key`.

من `@webc.site/pugc/analyze.js` استورد `condChain(node)`: يوسّع عقد الشروط المتداخلة في Pug إلى `[[test, block], ...]`، ويستخدم فرع `else` الأخير سلسلة فارغة كتعبير اختبار.

### وقت التشغيل والثوابت

- يوفّر `@webc.site/pugc/rt.js` الدوال `$tpl` و`$f` و`$n` و`$t` و`$a` و`$cls` و`$c` و`$h` و`$if` و`$each` و`$rmBlock` التي تُستخدم في ناتج الترجمة.
- تُرجع `$tpl(html)` دالة استنساخ للمقطع، وعند استدعائها تُرجع `[frag, node_li]`. تقرأ `$f(node)` العقدة الفرعية الأولى وتقرأ `$n(node)` العقدة الشقيقة التالية. تُحدّث `$t(node, val)` النص، وتُحدّث `$a(el, key, val)` الخاصية، وتدمج `$cls(...parts)` أسماء الفئات، وتضبط `$c(el, val)` خاصية `className`، وتضبط `$h(el, html)` محتوى HTML موثوقًا.
- `$if(anchor, branch_li)` تُرجع `[update, unmount]`، و`update(index, arg_li)` تُبدّل في الموقع الأصلي وتُعيد استخدام الفرع الشرطي، وكل عنصر في `branch_li` هو دالة تُرجع مثيل الرسم. `$each(anchor, itemMake, keyFn)` تُرجع `[update, unmount]`، و`update(list, outer_li)` تُعيد استخدام عناصر القائمة حسب المفتاح، وعند حذف `keyFn(item, index)` يُستخدم الفهرس. `$rmBlock(node_li, un_li)` تنفّذ دوال التنظيف بالتتابع ثم تزيل قائمة العقد.
- تصدّر وحدة `@webc.site/pugc/const.js` الثوابت `ERR_PUGC_UNSUPPORTED` (50) و`ERR_PUGC_PARSE` (51) و`DEFAULT_RT_SPEC` و`VOID_TAG_SET`.
- تُستخدم أكواد تعليمات التجميع `OP_TEXT` (1) و`OP_ATTR` (2) و`OP_CLS` (3) و`OP_RAW` (4) و`OP_IF` (5) و`OP_EACH` (6) لنقل التمثيل الوسيط بين `analyze.js` و`dom.js`.
