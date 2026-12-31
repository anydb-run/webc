# Pug সমজাতীয় কম্পাইলেচন আৰু ইনক্ৰিমেণ্টেল DOM আপডেট

Pug টেমপ্লেটক ছাৰ্ভাৰ-ছাইডৰ HTML ৰেণ্ডাৰিং ফাংচন আৰু ব্ৰাউজাৰ-ছাইডৰ সূক্ষ্ম-স্তৰীয় DOM আপডেট মডিউললৈ কম্পাইল কৰা হয়। ব্ৰাউজাৰ আউটপুটত Pug পাৰছাৰ অন্তৰ্ভুক্ত নহয়; ই কেৱল লঘু ৰানটাইমৰ ওপৰত নিৰ্ভৰ কৰে।

## ব্যৱহাৰ

ডেমোটি [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/pugc/examples/basic.js)-ৰ পৰা লোৱা হৈছে:

```js
import { domCompile } from '@webc.site/pugc'
import { ssrCompile } from '@webc.site/pugc/ssr.js'

// একে Pug টেমপ্লেটৰ পৰা একে সময়তে ছাৰ্ভাৰ-ছাইডৰ HTML আৰু ব্ৰাউজাৰৰ ইনক্ৰিমেণ্টেল আপডেট মডিউল সৃষ্টি কৰা হয়
const src = [
    '- const [title, item_li] = p',
    'section.Card',
    '  h1= title',
    '  ul',
    '    each item in item_li',
    '      li= item'
  ].join('\n'),
  render = ssrCompile(src)

console.log(render(['উপাদান', ['A', 'B']]))
console.log(domCompile(src).split('\n')[0])
```

## ইণ্টাৰফেচ

### ssrCompile

`@webc.site/pugc/ssr.js`-ৰ পৰা `ssrCompile`, `ssrCompileFile` ইম্প'ৰ্ট কৰক।

- `ssrCompile(src, filename = 'tpl.pug', basedir = '', param_li = ['p', 's', 'c', 'h'])`-এ Pug সৰ্স ক'ড কম্পাইল কৰি `(...args) => html` ৰেণ্ডাৰিং ফাংচন ঘূৰাই দিয়ে। `filename`-এ আপেক্ষিক `include` বিশ্লেষণ কৰিবলৈ ব্যৱহৃত হয়, `basedir`-এ পাথ ইনক্লুজনৰ বেছ ডাইৰেক্টৰী নিৰ্ধাৰণ কৰে, আৰু `param_li`-এ ৰেণ্ডাৰিং ফাংচনৰ পেৰামিটাৰৰ নাম নিৰ্ধাৰণ কৰে।
- `ssrCompileFile(file_path, basedir = '', param_li = ['p', 's', 'c', 'h'])`-এ পোনপটীয়াকৈ টেমপ্লেট ফাইল পঢ়ি কম্পাইল কৰে; `basedir` খালী হ'লে টেমপ্লেটটো থকা ডাইৰেক্টৰী ব্যৱহাৰ কৰা হয়।
- ডিফ'ল্ট পেৰামিটাৰ হ'ল `['p', 's', 'c', 'h']`। টেমপ্লেটত `- const [...] = p` ব্যৱহাৰ কৰি পৃষ্ঠাৰ ডেটা লোৱা যায়। ডাইনামিক টেক্সট আৰু এট্ৰিবিউট স্বয়ংক্ৰিয়ভাৱে এছ্কেপ কৰা হয়; `!=`-এ মূল HTML আউটপুট কৰে। ই টেগ, এট্ৰিবিউট, চৰ্ত, `each` আৰু `include` সমৰ্থন কৰে।
- উৎপন্ন ফাংচনে কেৱল ৰানটাইম সহায়ক ফাংচনৰ ওপৰত নিৰ্ভৰ কৰে, Pug মডিউল লোড নকৰে। টেমপ্লেট পাৰছ বিফল হ'লে `ERR_PUGC_PARSE` আৰু আপাতত সমৰ্থিত নোহোৱা ন'ড প্ৰকাৰ সন্মুখীন হ'লে `ERR_PUGC_UNSUPPORTED` পেছ কৰা হয়।

### domCompile

ডিফ'ল্ট এণ্ট্ৰি পইণ্ট `@webc.site/pugc`-ৰ পৰা `domCompile`, `domCompileFile` ইম্প'ৰ্ট কৰক।

- `domCompile(src, filename = 'tpl.pug', basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')`-এ ইয়াক এটা স্বতন্ত্ৰ ESM মডিউল ষ্ট্ৰিংলৈ কম্পাইল কৰে। `filename` আৰু `basedir`-এ `include` বিশ্লেষণ কৰিবলৈ ব্যৱহৃত হয়, `rt_spec`-এ ৰানটাইম মডিউলৰ বিৱৰণী নিৰ্ধাৰণ কৰে, আৰু `param_sig`-এ মডিউলৰ ডিফ'ল্ট এক্সপ'ৰ্ট ফাংচনৰ পেৰামিটাৰ ছিগনেচাৰ নিৰ্ধাৰণ কৰে।
- মডিউলে ডিফ'ল্টভাৱে `(p, s, c, h) => [frag, node_li, patch, unmount]` এক্সপ'ৰ্ট কৰে। `frag` হ'ল পৃষ্ঠাত পোনপটীয়াকৈ সন্নিৱিষ্ট কৰিব পৰা ডকুমেণ্ট ফ্ৰেগমেণ্ট, `node_li` হ'ল ষ্টেটিক স্কেলেটন ন'ড, `patch(...args)`-এ টেক্সট, এট্ৰিবিউট, চৰ্ত আৰু তালিকা স্থানীয়ভাৱে আপডেট কৰে, আৰু `unmount()`-এ উপন'ডসমূহ পৰিষ্কাৰ কৰে।
- `domCompileFile(file_path, basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')`-এ টেমপ্লেট ফাইল পঢ়ি কম্পাইল কৰে; `basedir` খালী হ'লে টেমপ্লেটটো থকা ডাইৰেক্টৰী ব্যৱহাৰ কৰা হয়।
- তালিকা কম্পাইল কৰাৰ পিছত ন'ডসমূহ কীৰ ভিত্তিত পুনৰ ব্যৱহাৰ কৰা হয়; ভাৰ্চুৱেল DOM নাই, আৰু ৰানটাইমত কেৱল সহায়ক ফাংচনসমূহ ইম্প'ৰ্ট কৰা হয়।

### pugAstParse আৰু pugFileParse

`@webc.site/pugc/parse.js`-ৰ পৰা `pugAstParse`, `pugFileParse` ইম্প'ৰ্ট কৰক।

- `pugAstParse(src, filename = 'tpl.pug', basedir = '')`-এ সৰ্স ক'ড ষ্ট্ৰিং পাৰছ কৰে আৰু `pug-load`-ৰ সহায়ত `include` সম্প্ৰসাৰিত কৰে; ফলত প্ৰাপ্ত সমতলীকৃত Pug AST ঘূৰাই দিয়ে। পাৰছ বিফল হ'লে `[ERR_PUGC_PARSE, filename, message]` পেছ কৰা হয়।
- `pugFileParse(file_path, basedir = '')`-এ টেমপ্লেট ফাইল পঢ়ি পাৰছ কৰে; `basedir` খালী হ'লে `pug-load`-এ টেমপ্লেটটো থকা ডাইৰেক্টৰী ব্যৱহাৰ কৰে।

### এট্ৰিবিউট আৰু চৰ্তৰ সহায়ক ফাংচন

`@webc.site/pugc/attr.js`-ৰ পৰা ইম্প'ৰ্ট কৰক:

- `htmlEsc(val)`: HTML টেক্সট আৰু এট্ৰিবিউট মান এছ্কেপ কৰে।
- `attrHtml(name, val)`: এটা HTML এট্ৰিবিউট ফ্ৰেগমেণ্ট সৃষ্টি কৰে। `null`, `undefined` আৰু `false`-এ খালী ষ্ট্ৰিং ঘূৰাই দিয়ে; `true`-এ কেৱল এট্ৰিবিউটৰ নাম আউটপুট কৰে; আন সকলো মান এছ্কেপ কৰি দুয়োবাৰ উদ্ধৃতিৰ ভিতৰত লিখা হয়।
- `attrParts(attr_li = [], strip_key = false)`: `{ name, val }` এট্ৰিবিউট তালিকা স্থিৰ ফ্ৰেগমেণ্ট আৰু ডাইনামিক এক্সপ্ৰেচনলৈ বিভক্ত কৰে আৰু `[parts, dynamic_class_li]` ঘূৰাই দিয়ে; এট্ৰিবিউটৰ ক্ৰম অক্ষুণ্ণ ৰখা হয়। `strip_key`-এ `key` এট্ৰিবিউট বাদ দিয়ে।

`@webc.site/pugc/analyze.js`-ৰ পৰা `condChain(node)` ইম্প'ৰ্ট কৰক: ই নেষ্ট কৰা Pug চৰ্ত ন'ডসমূহক `[[test, block], ...]`লৈ সম্প্ৰসাৰিত কৰে; শেষৰ `else` শাখাৰ বাবে পৰীক্ষাৰ এক্সপ্ৰেচন হিচাপে খালী ষ্ট্ৰিং ব্যৱহাৰ কৰা হয়।

### ৰানটাইম আৰু ধ্ৰুৱক

- `@webc.site/pugc/rt.js`-এ কম্পাইল কৰা আউটপুটত ব্যৱহৃত `$tpl`, `$f`, `$n`, `$t`, `$a`, `$cls`, `$c`, `$h`, `$if`, `$each` আৰু `$rmBlock` প্ৰদান কৰে।
- `$tpl(html)`-এ এটা ফ্ৰেগমেণ্ট ক্লোনিং ফাংচন ঘূৰাই দিয়ে; ইয়াক কল কৰিলে `[frag, node_li]` প্ৰাপ্ত হয়। `$f(node)` আৰু `$n(node)`-এ ক্ৰমে প্ৰথম উপন'ড আৰু পৰৱৰ্তী সহোদৰ ন'ড পঢ়ে। `$t(node, val)`-এ টেক্সট আপডেট কৰে, `$a(el, key, val)`-এ এট্ৰিবিউট আপডেট কৰে, `$cls(...parts)`-এ শ্ৰেণীৰ নামসমূহ একত্ৰিত কৰে, `$c(el, val)`-এ `className` সেট কৰে, আৰু `$h(el, html)`-এ বিশ্বাসযোগ্য HTML সেট কৰে।
- `$if(anchor, branch_li)`-এ `[update, unmount]` ঘূৰাই দিয়ে, `update(index, arg_li)`-এ মূল স্থানতে সলনি কৰি চৰ্তাধীন শাখা পুনঃব্যৱহাৰ কৰে, `branch_li`-ৰ প্ৰতিটো মন হৈছে ৰেণ্ডাৰিং ইনষ্টেন্স ঘূৰাই দিয়া ফাংচন। `$each(anchor, itemMake, keyFn)`-এ `[update, unmount]` ঘূৰাই দিয়ে, `update(list, outer_li)`-এ কীৰ সহায়ত তালিকাৰ আইটেম পুনঃব্যৱহাৰ কৰে, `keyFn(item, index)` বাদ দিলে ইনডেক্স ব্যৱহাৰ কৰা হয়। `$rmBlock(node_li, un_li)`-এ ক্ৰমে ক্লিনআপ ফাংচন চলাই ন'ডৰ তালিকা আঁতৰায়।
- `@webc.site/pugc/const.js`-এ `ERR_PUGC_UNSUPPORTED`（50）、`ERR_PUGC_PARSE`（51）、`DEFAULT_RT_SPEC` আৰু `VOID_TAG_SET` এক্সপৰ্ট কৰে।
- কম্পাইলৰ ইনষ্ট্ৰাকচন ক'ড `OP_TEXT`（1）、`OP_ATTR`（2）、`OP_CLS`（3）、`OP_RAW`（4）、`OP_IF`（5） আৰু `OP_EACH`（6） `analyze.js` আৰু `dom.js`-ৰ মাজত মধ্যৱৰ্তী প্ৰাতিৰূপ প্ৰেৰণ কৰিবলৈ ব্যৱহাৰ কৰা হয়।
