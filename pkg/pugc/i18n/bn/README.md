# Pug সমজাতীয় কম্পাইলেশন এবং ইনক্রিমেন্টাল DOM আপডেট

Pug টেমপ্লেটকে সার্ভার-সাইড HTML রেন্ডারিং ফাংশন এবং ব্রাউজার-সাইড সূক্ষ্ম-স্তরের DOM আপডেট মডিউলে কম্পাইল করুন। ব্রাউজার পণ্যে Pug পার্সার অন্তর্ভুক্ত থাকে না, কেবল লাইটওয়েট রানটাইমের ওপর নির্ভরশীল।

## ব্যবহার

ডেমোটি [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/pugc/examples/basic.js) থেকে নেওয়া হয়েছে:

```js
import { domCompile } from '@webc.site/pugc'
import { ssrCompile } from '@webc.site/pugc/ssr.js'

// একই Pug টেমপ্লেট থেকে একই সাথে সার্ভার-সাইড HTML এবং ব্রাউজার ইনক্রিমেন্টাল আপডেট মডিউল তৈরি হয়
const src = [
    '- const [title, item_li] = p',
    'section.Card',
    '  h1= title',
    '  ul',
    '    each item in item_li',
    '      li= item'
  ].join('\n'),
  render = ssrCompile(src)

console.log(render(['কম্পোনেন্ট', ['A', 'B']]))
console.log(domCompile(src).split('\n')[0])
```

## ইন্টারফেস

### ssrCompile

`@webc.site/pugc/ssr.js` থেকে `ssrCompile` এবং `ssrCompileFile` ইম্পোর্ট করুন।

- `ssrCompile(src, filename = 'tpl.pug', basedir = '', param_li = ['p', 's', 'c', 'h'])` Pug সোর্স কোড কম্পাইল করে `(...args) => html` রেন্ডারিং ফাংশন ফেরত দেয়। `filename` রিলেটিভ `include` পার্স করতে ব্যবহৃত হয়, `basedir` হলো ইনক্লুড পাথের বেস ডিরেক্টরি, আর `param_li` রেন্ডারিং ফাংশনের প্যারামিটার নাম নির্ধারণ করে।
- `ssrCompileFile(file_path, basedir = '', param_li = ['p', 's', 'c', 'h'])` সরাসরি টেমপ্লেট ফাইল পড়ে কম্পাইল করে; `basedir` খালি থাকলে টেমপ্লেটের অবস্থান ডিরেক্টরি ব্যবহার করে।
- ডিফল্ট প্যারামিটার হলো `['p', 's', 'c', 'h']`। টেমপ্লেটে `- const [...] = p` ব্যবহার করে পেজের ডেটা নেওয়া যায়। ডাইনামিক টেক্সট ও অ্যাট্রিবিউট স্বয়ংক্রিয়ভাবে এস্কেপ হয়, আর `!=` মূল HTML আউটপুট করে। ট্যাগ, অ্যাট্রিবিউট, কন্ডিশন, `each` এবং `include` সমর্থিত।
- জেনারেটেড ফাংশন শুধু রানটাইম সহায়ক ফাংশনের ওপর নির্ভরশীল, Pug মডিউল লোড করে না। টেমপ্লেট পার্স ব্যর্থ হলে `ERR_PUGC_PARSE` এবং অসমর্থিত নোড টাইপ পাওয়া গেলে `ERR_PUGC_UNSUPPORTED` থ্রো করে।

### domCompile

ডিফল্ট এন্ট্রি `@webc.site/pugc` থেকে `domCompile` ও `domCompileFile` ইম্পোর্ট করুন।

- `domCompile(src, filename = 'tpl.pug', basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` একটি স্বাধীন ESM মডিউল স্ট্রিং হিসেবে কম্পাইল করে। `filename` ও `basedir` `include` পার্স করতে ব্যবহৃত হয়, `rt_spec` রানটাইম মডিউলের স্পেসিফিকেশন নির্ধারণ করে, আর `param_sig` মডিউলের ডিফল্ট এক্সপোর্টেড ফাংশনের প্যারামিটার সিগনেচার নির্ধারণ করে।
- মডিউলটি ডিফল্টতে `(p, s, c, h) => [frag, node_li, patch, unmount]` এক্সপোর্ট করে। `frag` হলো সরাসরি পেজে ইনসার্ট করা যায় এমন ডকুমেন্ট ফ্র্যাগমেন্ট, `node_li` হলো স্ট্যাটিক স্কেলেটন নোড, `patch(...args)` টেক্সট, অ্যাট্রিবিউট, কন্ডিশন ও লিস্ট ইন-প্লেস আপডেট করে, আর `unmount()` সাব-নোড পরিষ্কার করে।
- `domCompileFile(file_path, basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` টেমপ্লেট ফাইল পড়ে কম্পাইল করে; `basedir` খালি থাকলে টেমপ্লেটের অবস্থান ডিরেক্টরি ব্যবহার করে।
- লিস্ট কম্পাইলের পর নোডগুলো কী অনুযায়ী পুনর্ব্যবহার করা হয়; ভার্চুয়াল DOM নেই, রানটাইমে শুধু সহায়ক ফাংশন ইম্পোর্ট করা হয়।

### pugAstParse ও pugFileParse

`@webc.site/pugc/parse.js` থেকে `pugAstParse` ও `pugFileParse` ইম্পোর্ট করুন।

- `pugAstParse(src, filename = 'tpl.pug', basedir = '')` সোর্স কোড স্ট্রিং পার্স করে এবং `pug-load` ব্যবহার করে `include` সম্প্রসারণ করে। ফলে ফ্ল্যাটকৃত Pug AST ফেরত পাওয়া যায়; পার্স ব্যর্থ হলে `[ERR_PUGC_PARSE, filename, message]` থ্রো করে।
- `pugFileParse(file_path, basedir = '')` টেমপ্লেট ফাইল পড়ে পার্স করে; `basedir` খালি থাকলে `pug-load` টেমপ্লেটের অবস্থান ডিরেক্টরি ব্যবহার করে।

### অ্যাট্রিবিউট ও কন্ডিশন সহায়ক

`@webc.site/pugc/attr.js` থেকে নিম্নলিখিতগুলো ইম্পোর্ট করুন:

- `htmlEsc(val)`: HTML টেক্সট ও অ্যাট্রিবিউট ভ্যালু এস্কেপ করে।
- `attrHtml(name, val)`: একটি HTML অ্যাট্রিবিউট ফ্র্যাগমেন্ট তৈরি করে। `null`, `undefined` ও `false` খালি স্ট্রিং ফেরত দেয়, `true` শুধু অ্যাট্রিবিউটের নাম আউটপুট করে, আর অন্যান্য ভ্যালু এস্কেপ করে ডাবল কোটের মধ্যে লেখে।
- `attrParts(attr_li = [], strip_key = false)`: `{ name, val }` অ্যাট্রিবিউটের তালিকা স্ট্যাটিক ফ্র্যাগমেন্ট ও ডাইনামিক এক্সপ্রেশনে ভাগ করে এবং `[parts, dynamic_class_li]` ফেরত দেয়; অ্যাট্রিবিউটের ক্রম বজায় থাকে। `strip_key` হলে `key` অ্যাট্রিবিউট বাদ দেওয়া হয়।

`@webc.site/pugc/analyze.js` থেকে `condChain(node)` ইম্পোর্ট করুন: এটি নেস্টেড Pug কন্ডিশন নোডকে `[[test, block], ...]` হিসেবে সম্প্রসারণ করে; শেষের `else` ব্রাঞ্চের পরীক্ষা এক্সপ্রেশন হিসেবে খালি স্ট্রিং ব্যবহার করে।

### রানটাইম ও কনস্ট্যান্ট

- `@webc.site/pugc/rt.js` কম্পাইলড আউটপুটে ব্যবহৃত `$tpl`, `$f`, `$n`, `$t`, `$a`, `$cls`, `$c`, `$h`, `$if`, `$each` এবং `$rmBlock` প্রদান করে।
- `$tpl(html)` একটি ফ্র্যাগমেন্ট ক্লোন ফাংশন ফেরত দেয়; কল করলে `[frag, node_li]` পাওয়া যায়। `$f(node)` ও `$n(node)` যথাক্রমে প্রথম সাব-নোড এবং পরবর্তী সিবলিং নোড পড়ে। `$t(node, val)` টেক্সট আপডেট করে, `$a(el, key, val)` অ্যাট্রিবিউট আপডেট করে, `$cls(...parts)` ক্লাস নাম একত্র করে, `$c(el, val)` `className` সেট করে, আর `$h(el, html)` নির্ভরযোগ্য HTML সেট করে।
- `$if(anchor, branch_li)` `[update, unmount]` ফেরত দেয়, `update(index, arg_li)` মূল অবস্থানে সুইচ করে শর্তসাপেক্ষ শাখা পুনঃব্যবহার করে, `branch_li`-এর প্রতিটি আইটেম একটি ফাংশন যা রেন্ডারিং ইনস্ট্যান্স ফেরত দেয়। `$each(anchor, itemMake, keyFn)` `[update, unmount]` ফেরত দেয়, `update(list, outer_li)` কী অনুসারে তালিকার আইটেম পুনঃব্যবহার করে, `keyFn(item, index)` বাদ দিলে সূচক ব্যবহার করা হয়। `$rmBlock(node_li, un_li)` পর্যায়ক্রমে পরিষ্কারকরণ ফাংশন চালায় এবং নোডের তালিকা সরিয়ে দেয়।
- `@webc.site/pugc/const.js` থেকে `ERR_PUGC_UNSUPPORTED` (50), `ERR_PUGC_PARSE` (51), `DEFAULT_RT_SPEC` এবং `VOID_TAG_SET` এক্সপোর্ট করা হয়।
- কম্পাইল নির্দেশনাকোড `OP_TEXT` (1), `OP_ATTR` (2), `OP_CLS` (3), `OP_RAW` (4), `OP_IF` (5) এবং `OP_EACH` (6) `analyze.js` ও `dom.js`-এর মাধ্যমে মধ্যবর্তী প্রতিনিধিত্ব আদান-প্রদানের জন্য ব্যবহৃত হয়।
