# ការកុំប៊ីល Pug ពហុស្ថាន និងការធ្វើបច្ចុប្បន្នភាព DOM បន្តបន្ទាប់

កុំប៊ីលម៉ូដែល Pug ទៅជាអនុគមន៍រ៉ឺនឌ័រ HTML ខាងម៉ាស៊ីនមេ និងម៉ូឌុលធ្វើបច្ចុប្បន្នភាព DOM លម្អិតខាងប្រេអ៊ីក្លរ។ ផលិតផលខាងប្រេអ៊ីក្លរមិនរួមបញ្ចូលវិភាគករ Pug ទេ ពឹងផ្អែកតែលើរ៉ូតីនដំណើរការដ៏ស្រាល។

## ការប្រើប្រាស់

ការបង្ហាញមកពី [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/pugc/examples/basic.js)៖

```js
import { domCompile } from '@webc.site/pugc'
import { ssrCompile } from '@webc.site/pugc/ssr.js'

// ម៉ូដែល Pug តែមួយបង្កើតទាំង HTML ខាងម៉ាស៊ីនមេ និងម៉ូឌុលធ្វើបច្ចុប្បន្នភាពបន្ថែមខាងប្រេអ៊ីក្លរ
const src = [
    '- const [title, item_li] = p',
    'section.Card',
    '  h1= title',
    '  ul',
    '    each item in item_li',
    '      li= item'
  ].join('\n'),
  render = ssrCompile(src)

console.log(render(['សមាសភាគ', ['A', 'B']]))
console.log(domCompile(src).split('\n')[0])
```

## ចំណុចប្រាស់

### ssrCompile

នាំចូល `ssrCompile`, `ssrCompileFile` ពី `@webc.site/pugc/ssr.js`។

- `ssrCompile(src, filename = 'tpl.pug', basedir = '', param_li = ['p', 's', 'c', 'h'])` កុំប៊ីលកូដប្រភព Pug ប្រគល់ត្រឡប់អនុគមន៍រ៉ឺនឌ័រ `(...args) => html`។ `filename` សម្រាប់វិភាគ `include` តាមផ្លូវទាក់ទង, `basedir` ជាឌីរ៉ិចទូរីហ្វឺរង់ផ្លូវរួម, `param_li` កំណត់ឈ្មោះប៉ារ៉ាម៉ែត្រអនុគមន៍រ៉ឺនឌ័រ។
- `ssrCompileFile(file_path, basedir = '', param_li = ['p', 's', 'c', 'h'])` អានហ្វាល់ម៉ូដែលដោយផ្ទាល់រួចកុំប៊ីល។ បើ `basedir` ទទេ នឹងប្រើឌីរ៉ិចទូរីដែលមានហ្វាល់ម៉ូដែលនោះ។
- ប៉ារ៉ាម៉ែត្រលំនាំដើមគឺ `['p', 's', 'c', 'h']` អាចប្រើ `- const [...] = p` នៅក្នុងម៉ូដែលដើម្បីទាញយកទិន្នន័យទំព័រ។ អត្ថបទ និងលក្ខណៈសម្បត្តិឌីណាមិកត្រូវបាន escape ដោយស្វ័យប្រវត្តិ, `!=` បញ្ចេញ HTML ដើម។ គាំទ្រស្លាក, លក្ខណៈសម្បត្តិ, លក្ខខណ្ឌ, `each` និង `include`។
- អនុគមន៍ដែលបង្កើតបានពឹងផ្អែកតែលើអនុគមន៍ជំនួយខណ្ឌំណើរការ មិនផ្ទុកម៉ូឌុល Pug ទេ។ ការវិភាគម៉ូដែលបរាជ័យបញ្ចេញ `ERR_PUGC_PARSE`, ជួបប្រភេទថ្នាំងដែលមិនទាន់គាំទ្របញ្ចេញ `ERR_PUGC_UNSUPPORTED`។

### domCompile

នាំចូល `domCompile`, `domCompileFile` ពីចំណុចចូលលំនាំដើម `@webc.site/pugc`។

- `domCompile(src, filename = 'tpl.pug', basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` កុំប៊ីលទៅជាខ្សែអក្សរម៉ូឌុល ESM ដាច់ដោយឡែក។ `filename` និង `basedir` សម្រាប់វិភាគ `include`, `rt_spec` កំណត់អ្នកបញ្ជាក់ម៉ូឌុលខណ្ឌំណើរការ, `param_sig` កំណត់ចហត្ថលេខាប៉ារ៉ាម៉ែត្រអនុគមន៍នាំចេញលំនាំដើម។
- ម៉ូឌុលនាំចេញលំនាំដើម `(p, s, c, h) => [frag, node_li, patch, unmount]`។ `frag` ជាផ្នែកឯកសារដែលអាចបញ្ចូលដោយផ្ទាល់ទៅទំព័រ, `node_li` ជាថ្នាំងស្គេលេតថេរ, `patch(...args)` ធ្វើបច្ចុប្បន្នភាពអត្ថបទ, លក្ខណៈសម្បត្តិ, លក្ខខណ្ឌ និងបញ្ជីនៅកន្លែង, `unmount()` លុបថ្នាំងកូន។
- `domCompileFile(file_path, basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` អានហ្វាល់ម៉ូដែលរួចកុំប៊ីល។ បើ `basedir` ទទេ នឹងប្រើឌីរ៉ិចទូរីដែលមានហ្វាល់ម៉ូដែលនោះ។
- បន្ទាប់ពីកុំប៊ីលបញ្ជី ថ្នាំងត្រូវបានប្រើឡើងវិញតាមគន្លឹះ។ គ្មាន virtual DOM ទេ ខណ្ឌំណើរការនាំចូលតែអនុគមន៍ជំនួយប៉ុណ្ណោះ។

### pugAstParse រួមទាំង pugFileParse

នាំចូល `pugAstParse`, `pugFileParse` ពី `@webc.site/pugc/parse.js`។

- `pugAstParse(src, filename = 'tpl.pug', basedir = '')` វិភាគខ្សែអក្សរប្រភព និងពង្រីក `include` តាមរយៈ `pug-load`, ប្រគល់ត្រឡប់ Pug AST ដែលបានរៀបជាបន្ទាត់។ បើវិភាគបរាជ័យ បញ្ចេញ `[ERR_PUGC_PARSE, filename, message]`។
- `pugFileParse(file_path, basedir = '')` អាន និងវិភាគហ្វាល់ម៉ូដែល។ បើ `basedir` ទទេ `pug-load` នឹងប្រើឌីរ៉ិចទូរីដែលមានហ្វាល់ម៉ូដែលនោះ។

### ជំនួយលក្ខណៈសម្បត្តិ និងលក្ខខណ្ឌ

នាំចូលពី `@webc.site/pugc/attr.js`៖

- `htmlEsc(val)`៖ escape អត្ថបទ និងតម្លៃលក្ខណៈសម្បត្តិ HTML។
- `attrHtml(name, val)`៖ បង្កើតផ្នែកលក្ខណៈសម្បត្តិ HTML មួយ។ `null`, `undefined` និង `false` ប្រគល់ត្រឡប់ខ្សែអក្សរទទេ, `true` បញ្ចេញតែឈ្មោះលក្ខណៈសម្បត្តិ, តម្លៃផ្សេងទៀត escape រួចដាក់ក្នុងស្នាមឃ្លីប។
- `attrParts(attr_li = [], strip_key = false)`៖ បំបែកបញ្ជីលក្ខណៈសម្បត្តិ `{ name, val }` ទៅជាផ្នែកថេរ និងកន្សោមឌីណាមិក, ប្រគល់ត្រឡប់ `[parts, dynamic_class_li]` រក្សាលំដាប់លក្ខណៈសម្បត្តិ។ `strip_key` នឹងខ្ចាន់លក្ខណៈសម្បត្តិ `key`។

នាំចូល `condChain(node)` ពី `@webc.site/pugc/analyze.js`៖ ពង្រីកថ្នាំងលក្ខខណ្ឌ Pug ដែលរៀបជាកម្រិតទៅជា `[[test, block], ...]`, សាខា `else` ចុងបញ្ចប់ប្រើខ្សែអក្សរទទេជាកន្សោមតេស្ត។

### រ៉ូតីនដំណើរការ និងថេរ

- `@webc.site/pugc/rt.js` ផ្តល់ `$tpl`, `$f`, `$n`, `$t`, `$a`, `$cls`, `$c`, `$h`, `$if`, `$each` និង `$rmBlock` ដែលផលិតផលកុំប៊ីលប្រើ។
- `$tpl(html)` ប្រគល់ត្រឡប់អនុគមន៍ក្លូនផ្នែក ហៅរួចប្រគល់ត្រឡប់ `[frag, node_li]`។ `$f(node)` និង `$n(node)` អានថ្នាំងកូនទីមួយ និងថ្នាំងបងប្អូនបន្ទាប់។ `$t(node, val)` ធ្វើបច្ចុប្បន្នភាពអត្ថបទ, `$a(el, key, val)` ធ្វើបច្ចុប្បន្នភាពលក្ខណៈសម្បត្តិ, `$cls(...parts)` រួមបញ្ចូលឈ្មោះថ្នាក់, `$c(el, val)` កំណត់ `className`, `$h(el, html)` កំណត់ HTML ដែលទទួលជានិច្ច។
- `$if(anchor, branch_li)` បញ្ចាញ `[update, unmount]` ហើយ `update(index, arg_li)` ប្ដូរនៅទីតាំងដើម និងប្រើប្រាស់វិញនូវសាខាតាមលក្ខខណ្ឌ ដោយឱ្យតែរាល់ធាតុនៃ `branch_li` ជាអនុគមន៍ដែលបញ្ចាញឧទាហរណ៍រ៉ឺនឌ័រ។ `$each(anchor, itemMake, keyFn)` បញ្ចាញ `[update, unmount]` ហើយ `update(list, outer_li)` ប្រើប្រាស់វិញនូវធាតុក្នុងបញ្ជីតាមគន្លឹះ ខណៈដែល `keyFn(item, index)` ប្រើសន្ទស្សន៍ប្រសិនបើមិនបានបញ្ចូល។ `$rmBlock(node_li, un_li)` ដំណើរការអនុគមន៍សម្អាតជាបន្តបន្ទាប់ ហើយលុបចោលបញ្ជីថ្នាំង។
- `@webc.site/pugc/const.js` បង្ហាញ `ERR_PUGC_UNSUPPORTED`（50）、`ERR_PUGC_PARSE`（51）、`DEFAULT_RT_SPEC` និង `VOID_TAG_SET`។
- កូដបញ្ជាសម្រាប់ការកុំប៊ីល `OP_TEXT`（1）、`OP_ATTR`（2）、`OP_CLS`（3）、`OP_RAW`（4）、`OP_IF`（5） និង `OP_EACH`（6）ត្រូវបានប្រើសម្រាប់ផ្ទេរតំណាងកណ្ដាលរវាង `analyze.js` និង `dom.js`។
