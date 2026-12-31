# Pug کی آئسو مورفک کمپائلیشن اور inkremental DOM اپ ڈیٹس

Pug ٹیمپلیٹس کو سرور سائیڈ HTML رینڈرنگ فنکشنز اور براؤزر سائیڈ fine-grained DOM اپ ڈیٹ ماڈیولز میں کمپائل کیا جاتا ہے۔ براؤزر آؤٹ پٹ میں Pug پارسر شامل نہیں ہوتا، صرف ہلکے رن ٹائم پر انحصار کیا جاتا ہے۔

## استعمال

ڈیمو [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/pugc/examples/basic.js) سے لیا گیا ہے:

```js
import { domCompile } from '@webc.site/pugc'
import { ssrCompile } from '@webc.site/pugc/ssr.js'

// ایک ہی Pug ٹیمپلیٹ سے سرور سائیڈ HTML اور براؤزر انکریمنٹل اپڈیٹ ماڈیول دونوں بنائے جاتے ہیں
const src = [
    '- const [title, item_li] = p',
    'section.Card',
    '  h1= title',
    '  ul',
    '    each item in item_li',
    '      li= item'
  ].join('\n'),
  render = ssrCompile(src)

console.log(render(['کمپوننٹ', ['A', 'B']]))
console.log(domCompile(src).split('\n')[0])
```

## انٹرفیس

### ssrCompile

`@webc.site/pugc/ssr.js` سے `ssrCompile` اور `ssrCompileFile` درآمد کریں۔

- `ssrCompile(src, filename = 'tpl.pug', basedir = '', param_li = ['p', 's', 'c', 'h'])` Pug سورس کوڈ کو کمپائل کرتا ہے اور `(...args) => html` رینڈرنگ فنکشن واپس کرتا ہے۔ `filename` نسبتی `include` کی تشریح کے لیے استعمال ہوتا ہے، `basedir` شامل پاتھ کی بنیادی ڈائریکٹری ہے، اور `param_li` رینڈرنگ فنکشن کے پیرامیٹرز کے نام مقرر کرتا ہے۔
- `ssrCompileFile(file_path, basedir = '', param_li = ['p', 's', 'c', 'h'])` براہِ راست ٹیمپلیٹ فائل پڑھ کر کمپائل کرتا ہے، جب `basedir` خالی ہو تو ٹیمپلیٹ کی موجودہ ڈائریکٹری استعمال کی جاتی ہے۔
- ڈیفالٹ پیرامیٹرز `['p', 's', 'c', 'h']` ہیں، ٹیمپلیٹ میں `- const [...] = p` کے ذریعے صفحے کا ڈیٹا حاصل کیا جا سکتا ہے۔ متحرک متن اور خصوصیات خودکار طور پر اسکیپ ہوتی ہیں، `!=` اصل HTML خارج کرتا ہے۔ ٹیگز، خصوصیات، شرائط، `each` اور `include` کی سپورٹ موجود ہے۔
- پیدا شدہ فنکشن صرف رن ٹائم معاون فنکشنز پر منحصر ہے، Pug ماڈیول لوڈ نہیں کرتا۔ ٹیمپلیٹ کی پارسنگ ناکام ہونے پر `ERR_PUGC_PARSE` تھرا دیا جاتا ہے، اور غیر معاون نوڈ قسم کے سامنے آنے پر `ERR_PUGC_UNSUPPORTED` تھرا دیا جاتا ہے۔

### domCompile

ڈیفالٹ انٹری `@webc.site/pugc` سے `domCompile` اور `domCompileFile` امپورٹ کیے جاتے ہیں۔

- `domCompile(src, filename = 'tpl.pug', basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` کو الگ ESM ماڈیول اسٹرنگ میں کمپائل کرتا ہے۔ `filename` اور `basedir`، `include` کی پارسنگ کے لیے استعمال ہوتے ہیں، `rt_spec` رن ٹائم ماڈیول اسپیسیفائر مقرر کرتا ہے، اور `param_sig` ماڈیول کے ڈیفالٹ ایکسپورٹ فنکشن کے پیرامیٹر سگنیچر کو ظاہر کرتا ہے۔
- ماڈیول ڈیفالٹ طور پر `(p, s, c, h) => [frag, node_li, patch, unmount]` ایکسپورٹ کرتا ہے۔ `frag` ایک دستاویز کا ٹکڑا ہے جسے براہِ راست صفحے میں شامل کیا جا سکتا ہے، `node_li` ساکن اسکیلیٹن نوڈز ہیں، `patch(...args)` متن، خصوصیات، شرائط اور فہرستوں کو مقامی طور پر اپ ڈیٹ کرتا ہے، اور `unmount()` ذیلی نوڈز صاف کرتا ہے۔
- `domCompileFile(file_path, basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` ٹیمپلیٹ فائل پڑھ کر کمپائل کرتا ہے، جب `basedir` خالی ہو تو ٹیمپلیٹ کی موجودہ ڈائریکٹری استعمال کی جاتی ہے۔
- فہرست کے کمپائل ہونے کے بعد نوڈز کو کلید کے لحاظ سے دوبارہ استعمال کیا جاتا ہے؛ ورچوئل DOM نہیں ہے، رن ٹائم پر صرف معاون فنکشنز امپورٹ کیے جاتے ہیں۔

### pugAstParse اور pugFileParse

`@webc.site/pugc/parse.js` سے `pugAstParse` اور `pugFileParse` امپورٹ کیے جاتے ہیں۔

- `pugAstParse(src, filename = 'tpl.pug', basedir = '')` سورس کوڈ اسٹرنگ کو پارس کرتا ہے اور `pug-load` کے ذریعے `include` کو پھیلاتا ہے، ہموار کردہ Pug AST واپس کرتا ہے، پارسنگ ناکام ہونے پر `[ERR_PUGC_PARSE, filename, message]` تھرا د
- `pugFileParse(file_path, basedir = '')` ٹیمپلیٹ فائل کو پڑھتا اور پارس کرتا ہے؛ `basedir` خالی ہونے پر `pug-load` ٹیمپلیٹ کے موجودہ ڈائریکٹری کو استعمال کرتا ہے۔

### خصوصیات اور شرائط کے معاون

`@webc.site/pugc/attr.js` سے درآمد کریں:

- `htmlEsc(val)`: HTML متن اور خصوصیت کی قدر کو ایسکیپ کرتا ہے۔
- `attrHtml(name, val)`: ایک HTML خصوصیت کا حصّہ تیار کرتا ہے۔ `null`، `undefined` اور `false` خالی اسٹرنگ واپس کرتے ہیں؛ `true` صرف خصوصیت کا نام آؤٹ پٹ کرتا ہے، دیگر قدریں ایسکیپ ہو کر دوہرے حروفِ اقتباس میں لکھی جاتی ہیں۔
- `attrParts(attr_li = [], strip_key = false)`: `{ name, val }` خصوصیتوں کی فہرست کو جامد حصّوں اور متغیر اظہاروں میں تقسیم کرتا ہے، `[parts, dynamic_class_li]` واپس کرتا ہے، اور خصوصیتوں کا ترتیب برقرار رکھتا ہے۔ `strip_key` کی صورت میں `key` خصوصیت نظرانداز کی جاتی ہے۔

`@webc.site/pugc/analyze.js` سے `condChain(node)` درآمد کریں: اندرونی Pug شرطی نوڈز کو `[[test, block], ...]` میں پھیلاتا ہے، آخری `else` شاخ خالی اسٹرنگ کو امتحانی اظہار کے طور پر استعمال کرتی ہے۔

### رن ٹائم اور مستقلات

- `@webc.site/pugc/rt.js` کمپائل شدہ آؤٹ پٹ میں استعمال ہونے والے `$tpl`، `$f`، `$n`، `$t`، `$a`، `$cls`، `$c`، `$h`، `$if`، `$each` اور `$rmBlock` فراہم کرتا ہے۔
- `$tpl(html)` ایک حصّہ کلون کرنے والا فنکشن واپس کرتا ہے، کال کرنے پر `[frag, node_li]` واپس آتا ہے۔ `$f(node)` اور `$n(node)` بالترتیب پہلا ذیلی نوڈ اور اگلا بھائی نوڈ پڑھتے ہیں۔ `$t(node, val)` متن اپ ڈیٹ کرتا ہے، `$a(el, key, val)` خصوصیت اپ ڈیٹ کرتا ہے، `$cls(...parts)` کلاس ناموں کو یکجا کرتا ہے، `$c(el, val)` `className` مقرر کرتا ہے، `$h(el, html)` قابلِ اعتماد HTML مقرر کرتا ہے۔
- `$if(anchor, branch_li)` `[update, unmount]` واپس کرتا ہے، `update(index, arg_li)` اصل مقام پر شرطی شاخ کو تبدیل کر کے دوبارہ استعمال کرتا ہے، `branch_li` کی ہر شے وہ فنکشن ہے جو رینڈرنگ انسٹنس واپس کرتا ہے۔ `$each(anchor, itemMake, keyFn)` `[update, unmount]` واپس کرتا ہے، `update(list, outer_li)` کلید کے مطابق فہرست کی شےوں کو دوبارہ استعمال کرتا ہے، جب `keyFn(item, index)` کو چھوڑا جائے تو انڈیکس استعمال کیا جاتا ہے۔ `$rmBlock(node_li, un_li)` صفائی دینے والے فنکشنز کو ترتیب سے چلا کر نوڈز کی فہرست کو ہٹا دیتا ہے۔
- `@webc.site/pugc/const.js` سے `ERR_PUGC_UNSUPPORTED`（50）、`ERR_PUGC_PARSE`（51）、`DEFAULT_RT_SPEC` اور `VOID_TAG_SET` ایکسپورٹ کیے جاتے ہیں۔
- کمپاؤنگ انسٹرکشن کوڈ `OP_TEXT`（1）、`OP_ATTR`（2）、`OP_CLS`（3）、`OP_RAW`（4）、`OP_IF`（5）اور `OP_EACH`（6）کا استعمال `analyze.js` اور `dom.js` کے درمیان درمیانی نمائندگی منتقل کرنے کے لیے کیا جاتا ہے۔
