# کۆمپایلکردنی هاوشێوەی Pug و نوێکردنەوەی زیادەیی DOM

قالبەکانی Pug کۆمپایل بکە بۆ فانکشنی ڕەندەرکردنی HTML لە لای سێرڤەر و مۆدیولی نوێکردنەوەی وردی DOM لە لای براوزەر. بەرهەمی براوزەر هیچ پارسەرێکی Pug لەخۆ ناگرێت و تەنها پشت بە ڕان‌تایمێکی سووک دەبەستێت.

## بەکارهێنان

نموونەکە لە [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/pugc/examples/basic.js) وەرگیراوە:

```js
import { domCompile } from '@webc.site/pugc'
import { ssrCompile } from '@webc.site/pugc/ssr.js'

// هەمان قالبی Pug، هەم HTMLی لای سێرڤەر و هەم مۆدیولی نوێکردنەوەی زیادەیی براوزەر دروست دەکات
const src = [
    '- const [title, item_li] = p',
    'section.Card',
    '  h1= title',
    '  ul',
    '    each item in item_li',
    '      li= item'
  ].join('\n'),
  render = ssrCompile(src)

console.log(render(['پێکهاتە', ['A', 'B']]))
console.log(domCompile(src).split('\n')[0])
```

## ڕووکار

### ssrCompile

`ssrCompile` و `ssrCompileFile` لە `@webc.site/pugc/ssr.js` هاوردە بکە.

- `ssrCompile(src, filename = 'tpl.pug', basedir = '', param_li = ['p', 's', 'c', 'h'])` کۆدی سەرچاوەی Pug کۆمپایل دەکات و فانکشنی ڕەندەرکردنی `(...args) => html` دەگەڕێنێتەوە. `filename` بۆ پارسکردنی `include`ی ڕێژەیی بەکاردێت، `basedir` دایرێکتۆری بنەڕەتیی ڕێڕەوی ناوەڕاستە و `param_li` ناوەکانی پارامەتری فانکشنی ڕەندەرکردن دیاری دەکات.
- `ssrCompileFile(file_path, basedir = '', param_li = ['p', 's', 'c', 'h'])` ڕاستەوخۆ فایلە قالبەکە دەخوێنێتەوە و کۆمپایل دەکات؛ کاتێک `basedir` بەتاڵ بێت، دایرێکتۆری فایلە قالبەکە بەکاردێت.
- پارامەتری بنەڕەتی `['p', 's', 'c', 'h']`ە و لە قالبدا دەتوانیت بە `- const [...] = p` داتای پەڕەکە وەربگریت. دەق و تایبەتمەندییە دینامیکییەکان بە شێوەی خۆکار ئیسکەپ دەکرێن و `!=` HTMLی ڕەسەن دەردەخات. پشتگیری لە تێگ، تایبەتمەندی، مەرج، `each` و `include` دەکات.
- فانکشنی دروستکراو تەنها پشت بە فانکشنە یارمەتیدەرەکانی ڕان‌تایم دەبەستێت و مۆدیولی Pug بار ناکات. شکستی پارسکردنی قالب `ERR_PUGC_PARSE` دەخاتەڕوو و ڕووبەڕووبوونەوە لەگەڵ جۆری نۆدی پشتگیری‌نەکراو `ERR_PUGC_UNSUPPORTED` دەخاتەڕوو.

### domCompile

`domCompile` و `domCompileFile` لە خاڵی چوونەژوورەوەی بنەڕەتی `@webc.site/pugc` هاوردە بکە.

- `domCompile(src, filename = 'tpl.pug', basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` کۆمپایل دەکات بۆ زنجیرەیەک کۆدی مۆدولی ESMی سەربەخۆ. `filename` و `basedir` بۆ پارسکردنی `include` بەکاردێن، `rt_spec` وردەکاریی مۆدولی ڕان‌تایم دیاری دەکات و `param_sig` ئیمزای پارامەتری فانکشنی دەرکردنی بنەڕەتیی مۆدول دیاری دەکات.
- مۆدولەکە بە شێوەی بنەڕەتی `(p, s, c, h) => [frag, node_li, patch, unmount]` دەردەکات. `frag` دیت‌فرەگمێنتێکە کە ڕاستەوخۆ دەتوانرێت بخرێتە ناو پەڕەکە، `node_li` لیستێکی نۆدی اسکێلەتی جێگیرە، `patch(...args)` دەق، تایبەتمەندی، مەرج و لیستەکان لە جێیان نوێ دەکاتەوە و `unmount()` نۆدە منداڵەکان پاک دەکاتەوە.
- `domCompileFile(file_path, basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` فایلە قالبەکە دەخوێنێتەوە و کۆمپایل دەکات؛ کاتێک `basedir` بەتاڵ بێت، دایرێکتۆری فایلە قالبەکە بەکاردێت.
- دوای کۆمپایلکردنی لیست، نۆدەکان بە پشتبەستن بە کی هەمان نۆدە دووبارە بەکاردەهێنرێن؛ هیچ DOMیەکی مەجازی نییە و ڕان‌تایم تەنها فانکشنە یارمەتیدەرەکان هاوردە دەکات.

### pugAstParse و pugFileParse

`pugAstParse` و `pugFileParse` لە `@webc.site/pugc/parse.js` هاوردە بکە.

- `pugAstParse(src, filename = 'tpl.pug', basedir = '')` زنجیرەی کۆدی سەرچاوە پارس دەکات و لە ڕێگەی `pug-load`ەوە `include`کان فراوان دەکات؛ پاشان ASTی Pugی تەختکراو دەگەڕێنێتەوە. لە کاتی شکستی پارسکردندا `[ERR_PUGC_PARSE, filename, message]` دەخاتەڕوو.
- `pugFileParse(file_path, basedir = '')` فایلە قالبەکە دەخوێنێتەوە و پارس دەکات؛ کاتێک `basedir` بەتاڵ بێت، `pug-load` دایرێکتۆری فایلە قالبەکە بەکاردەهێنێت.

### یارمەتیدەرەکانی تایبەتمەندی و مەرج

لە `@webc.site/pugc/attr.js` ئەمانە هاوردە بکە:

- `htmlEsc(val)`: دەق و بەهای تایبەتمەندیی HTML ئیسکەپ دەکات.
- `attrHtml(name, val)`: پارچەیەکی تاکەی تایبەتمەندی HTML دروست دەکات. `null`، `undefined` و `false` زنجیرەی بەتاڵ دەگەڕێنەوە، `true` تەنها ناوی تایبەتمەندی دەردەخات و هەموو بەهاکانی دیکە دوای ئیسکەپکردن لە نێوان دوو قوتابدا دەنووسرێن.
- `attrParts(attr_li = [], strip_key = false)`: لیستی تایبەتمەندیی `{ name, val }` دابەش دەکات بۆ پارچەی جێگیر و دەربڕینی دینامیکی و `[parts, dynamic_class_li]` دەگەڕێنێتەوە، لە کاتێکدا ڕیزبەندی تایبەتمەندییەکان دەپارێزێت. `strip_key` تایبەتمەندیی `key` پشتگوێ دەخات.

لە `@webc.site/pugc/analyze.js` فانکشنی `condChain(node)` هاوردە بکە: نۆدە مەرجییە لێکدانراوەکانی Pug دەکاتە `[[test, block], ...]`؛ لقە `else`ی کۆتایی زنجیرەیەک بە زنجیرەی بەتاڵ وەک دەربڕینی تاقیکردنەوە بەکاردەهێنێت.

### ڕان‌تایم و نەگۆڕەکان

- `@webc.site/pugc/rt.js` فانکشنەکانی `$tpl`، `$f`، `$n`، `$t`، `$a`، `$cls`، `$c`، `$h`، `$if`، `$each` و `$rmBlock` دابین دەکات کە بەرهەمی کۆمپایلکراو بەکاریان دەهێنێت.
- `$tpl(html)` فانکشنێکی کلۆنکردنی فرەگمێنت دەگەڕێنێتەوە و دوای بانگکردن `[frag, node_li]` دەگەڕێنێتەوە. `$f(node)` و `$n(node)` نۆدی منداڵی یەکەم و نۆدی براوەی دواتر دەخوێننەوە. `$t(node, val)` دەقی نوێ دەکاتەوە، `$a(el, key, val)` تایبەتمەندی نوێ دەکاتەوە، `$cls(...parts)` ناوەکانی پۆل تێکەڵ دەکات، `$c(el, val)` `className` دیاری دەکات و `$h(el, html)` HTMLی متمانەپێکراو دادەنێت.
- `$if(anchor, branch_li)` برەگەردێت `[update, unmount]`، `update(index, arg_li)` لە شوێنی خۆیدا گۆڕانکاری ئەنجام دەدات و لقی مەرجیی دووبارە بەکار دەهێنێت، هەر ماددەیەک لە `branch_li` فەنکشنێکە کە نموونەی ڕەندەرکردن برەگەرد دەکات. `$each(anchor, itemMake, keyFn)` برەگەردێت `[update, unmount]`، `update(list, outer_li)` بەپێی کلیل ماددەکانی لیست دووبارە بەکار دەهێنێت، کاتێک `keyFn(item, index)` سڕدرێتەوە، ژمارەی پلە بەکار دێت. `$rmBlock(node_li, un_li)` فەنکشنەکانی پاککردنەوە بە ڕیز جێبەجێ دەکات و لیستی گرێکان دەسڕێتەوە.
- `@webc.site/pugc/const.js` هەردوو `ERR_PUGC_UNSUPPORTED` (50) و `ERR_PUGC_PARSE` (51)، هەروەها `DEFAULT_RT_SPEC` و `VOID_TAG_SET` دەهێنێتە دەرەوە.
- کۆدە فەرمانەکانی وەرگێڕان `OP_TEXT` (1)، `OP_ATTR` (2)، `OP_CLS` (3)، `OP_RAW` (4)، `OP_IF` (5) و `OP_EACH` (6) بۆ ناردنی نوێنەرایەتیی ناوەندی لە نێوان `analyze.js` و `dom.js` بەکاردێن.
