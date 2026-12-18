# کامپایل هم‌شکل Pug و به‌روزرسانی افزایشی DOM

قالب‌های Pug را به تابع رندر HTML سمت سرور و ماژول به‌روزرسانی دقیق DOM در سمت مرورگر کامپایل کنید. خروجی مرورگر شامل تجزیه‌گر Pug نیست و تنها به یک زمان‌اجرای سبک وابسته است.

## استفاده

نمونه از [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/pugc/examples/basic.js) گرفته شده است:

```js
import { domCompile } from '@webc.site/pugc'
import { ssrCompile } from '@webc.site/pugc/ssr.js'

// یک قالب Pug واحد هم‌زمان HTML سمت سرور و ماژول به‌روزرسانی افزایشی مرورگر تولید می‌کند
const src = [
    '- const [title, item_li] = p',
    'section.Card',
    '  h1= title',
    '  ul',
    '    each item in item_li',
    '      li= item'
  ].join('\n'),
  render = ssrCompile(src)

console.log(render(['اجزای', ['A', 'B']]))
console.log(domCompile(src).split('\n')[0])
```

## رابط‌ها

### ssrCompile

`ssrCompile` و `ssrCompileFile` را از `@webc.site/pugc/ssr.js` وارد کنید.

- `ssrCompile(src, filename = 'tpl.pug', basedir = '', param_li = ['p', 's', 'c', 'h'])` کد منبع Pug را کامپایل می‌کند و تابع رندر `(...args) => html` را برمی‌گرداند. `filename` برای تجزیهٔ `include`های نسبی به‌کار می‌رود، `basedir` دایرکتوری مرجعِ مسیرهای شامل‌شده است و `param_li` نام پارامترهای تابع رندر را تعیین می‌کند.
- `ssrCompileFile(file_path, basedir = '', param_li = ['p', 's', 'c', 'h'])` فایل قالب را مستقیماً می‌خواند و کامپایل می‌کند؛ اگر `basedir` خالی باشد، از دایرکتوری محل قالب استفاده می‌شود.
- مقدار پیش‌فرض `['p', 's', 'c', 'h']` است و در قالب می‌توان با `- const [...] = p` داده‌های صفحه را استخراج کرد. متن و ویژگی‌های پویا به‌طور خودکار اِسکیپ می‌شوند و `!=` محتوای HTML خام را نمایش می‌دهد. از تگ‌ها، ویژگی‌ها، شرایط، `each` و `include` پشتیبانی می‌کند.
- تابع تولیدشده تنها به توابع کمکی زمان‌اجرا وابسته است و ماژول Pug را بارگذاری نمی‌کند. شکست در تجزیه قالب `ERR_PUGC_PARSE` را پرتاب می‌کند و برخورد با نوع گره‌ای که فعلاً پشتیبانی نمی‌شود `ERR_PUGC_UNSUPPORTED` را پرتاب می‌کند.

### domCompile

`domCompile` و `domCompileFile` را از نقطه ورود پیش‌فرض `@webc.site/pugc` وارد کنید.

- `domCompile(src, filename = 'tpl.pug', basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` قالب را به رشتهٔ ماژول ESM مستقل کامپایل می‌کند. `filename` و `basedir` برای تجزیه `include` استفاده می‌شوند، `rt_spec` مشخصات ماژول زمان‌اجرا را تعیین می‌کند و `param_sig` امضای پارامترهای تابع خروجی پیش‌فرض ماژول را مشخص می‌کند.
- ماژول به‌طور پیش‌فرض `(p, s, c, h) => [frag, node_li, patch, unmount]` را صادر می‌کند. `frag` یک سند‌قطعه است که مستقیماً در صفحه قابل درج است، `node_li` گره‌های اسکلت‌بندی ایستا را نگه می‌دارد، `patch(...args)` متن، ویژگی‌ها، شرایط و فهرست‌ها را در‌جا به‌روزرسانی می‌کند و `unmount()` زیرگره‌ها را پاک‌سازی می‌کند.
- `domCompileFile(file_path, basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` فایل قالب را می‌خواند و کامپایل می‌کند؛ اگر `basedir` خالی باشد، از دایرکتوری محل قالب استفاده می‌شود.
- پس از کامپایل فهرست‌ها، گره‌ها با استفاده از کلید بازتضعیف می‌شوند؛ هیچ DOM مجازی وجود ندارد و زمان‌اجرا تنها توابع کمکی را وارد می‌کند.

### pugAstParse و pugFileParse

`pugAstParse` و `pugFileParse` را از `@webc.site/pugc/parse.js` وارد کنید.

- `pugAstParse(src, filename = 'tpl.pug', basedir = '')` رشتهٔ کد منبع را تجزیه می‌کند و با استفاده از `pug-load` شامل‌شدگی‌ها را گسترش می‌دهد؛ سپس AST تخت‌شدهٔ Pug را برمی‌گرداند. در صورت شکست تجزیه، `[ERR_PUGC_PARSE, filename, message]` را پرتاب می‌کند.
- `pugFileParse(file_path, basedir = '')` فایل قالب را می‌خواند و تجزیه می‌کند؛ اگر `basedir` خالی باشد، `pug-load` از دایرکتوری محل قالب استفاده می‌کند.

### کمک‌کننده‌های ویژگی و شرط

از `@webc.site/pugc/attr.js` وارد کنید:

- `htmlEsc(val)` متن و مقادیر ویژگی‌های HTML را اِسکیپ می‌کند.
- `attrHtml(name, val)` یک قطعهٔ ویژگی HTML تولید می‌کند. `null`، `undefined` و `false` رشتهٔ خالی برمی‌گردانند، `true` تنها نام ویژگی را نمایش می‌دهد و سایر مقادیر پس از اِسکیپ درون گیومهٔ دوگانه قرار می‌گیرند.
- `attrParts(attr_li = [], strip_key = false)` فهرست ویژگی‌های `{ name, val }` را به قطعات ایستا و عبارات پویا تقسیم می‌کند و `[parts, dynamic_class_li]` را برمی‌گرداند؛ ترتیب ویژگی‌ها حفظ می‌شود. اگر `strip_key` فعال باشد، ویژگی `key` نادیده گرفته می‌شود.

`condChain(node)` را از `@webc.site/pugc/analyze.js` وارد کنید: این تابع گره‌های شرطی تو در توی Pug را به `[[test, block], ...]` گسترش می‌دهد و شاخهٔ `else` نهایی از رشتهٔ خالی به‌عنوان عبارت شرطی استفاده می‌کند.

### زمان‌اجرا و ثابت‌ها

- `@webc.site/pugc/rt.js` توابع مورد استفاده در خروجی کامپایل‌شده را فراهم می‌کند: `$tpl`، `$f`، `$n`، `$t`، `$a`، `$cls`، `$c`، `$h`، `$if`، `$each` و `$rmBlock`.
- `$tpl(html)` تابعی برای کلون‌سازی قطعه برمی‌گرداند که پس از فراخوانی، `[frag, node_li]` را باز می‌گرداند. `$f(node)` و `$n(node)` به‌ترتیب اولین زیرگره و گرهٔ برادر بعدی را می‌خوانند. `$t(node, val)` متن را به‌روزرسانی می‌کند، `$a(el, key, val)` ویژگی را به‌روزرسانی می‌کند، `$cls(...parts)` نام‌های کلاس را ادغام می‌کند، `$c(el, val)` مقدار `className` را تنظیم می‌کند و `$h(el, html)` HTML مورد اعتماد را تنظیم می‌کند.
- `$if(anchor, branch_li)` مقدار `[update, unmount]` را برمی‌گرداند؛ `update(index, arg_li)` شاخهٔ شرطی را در جای خود جابه‌جا کرده و بازاستفاده می‌کند و هر مورد در `branch_li` تابعی است که نمونهٔ رندر را برمی‌گرداند. `$each(anchor, itemMake, keyFn)` مقدار `[update, unmount]` را برمی‌گرداند؛ `update(list, outer_li)` با کلید، موارد فهرست را بازاستفاده می‌کند و اگر `keyFn(item, index)` حذف شود از نمایه استفاده می‌شود. `$rmBlock(node_li, un_li)` توابع پاک‌سازی را به‌ترتیب اجرا کرده و فهرست گره‌ها را حذف می‌کند.
- `@webc.site/pugc/const.js` مقدارهای `ERR_PUGC_UNSUPPORTED` (50)، `ERR_PUGC_PARSE` (51)، `DEFAULT_RT_SPEC` و `VOID_TAG_SET` را صادر می‌کند.
- کدهای دستورالعمل کامپایل `OP_TEXT` (1)، `OP_ATTR` (2)، `OP_CLS` (3)، `OP_RAW` (4)، `OP_IF` (5) و `OP_EACH` (6) برای انتقال نمایش میانی میان `analyze.js` و `dom.js` به کار می‌روند.
