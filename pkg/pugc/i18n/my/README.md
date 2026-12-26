# Pug တစ်ပြေးညီ ကိုဒ်ဖော်ထုတ်ခြင်းနှင့် အပိုင်းလိုက် DOM အပ်ဒိတ်

Pug template များကို server-side HTML render function နှင့် browser-side အသေးစိတ် DOM update module အဖြစ် compile လုပ်သည်။ browser output တွင် Pug parser မပါဝင်ဘဲ lightweight runtime သာ အမှီရှိသည်။

## အသုံးပြုနည်း

နမူနာကို [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/pugc/examples/basic.js) မှ ယူတင်ထားသည်-

```js
import { domCompile } from '@webc.site/pugc'
import { ssrCompile } from '@webc.site/pugc/ssr.js'

// Pug template တစ်ခုတည်းဖြင့် server-side HTML နှင့် browser-side incremental update module တစ်ပြိုင်နက် ထုတ်လုပ်သည်
const src = [
    '- const [title, item_li] = p',
    'section.Card',
    '  h1= title',
    '  ul',
    '    each item in item_li',
    '      li= item'
  ].join('\n'),
  render = ssrCompile(src)

console.log(render(['Component', ['A', 'B']]))
console.log(domCompile(src).split('\n')[0])
```

## API

### ssrCompile

`@webc.site/pugc/ssr.js` မှ `ssrCompile`၊ `ssrCompileFile` တို့ကို import လုပ်သည်။

- `ssrCompile(src, filename = 'tpl.pug', basedir = '', param_li = ['p', 's', 'c', 'h'])` သည် Pug source code ကို compile လုပ်ပြီး `(...args) => html` render function ကို ပြန်အပ်သည်။ `filename` သည် relative `include` များကို ဖြေရှင်းရန် အသုံးပြုပြီး `basedir` သည် include path များ၏ base directory ဖြစ်ကာ `param_li` သည် render function parameter အမည်များကို သတ်မှတ်သည်။
- `ssrCompileFile(file_path, basedir = '', param_li = ['p', 's', 'c', 'h'])` သည် template file ကို တိုက်ရိုက်ဖတ်၍ compile လုပ်သည်။ `basedir` ဟာကွာနေလျှင် template မှာရှိသည့် directory ကို အသုံးပြုသည်။
- default parameter မှာ `['p', 's', 'c', 'h']` ဖြစ်ပြီး template ထဲမှာ `- const [...] = p` ဟု ရေးကာ page data များကို ရယူနိုင်သည်။ dynamic text နှင့် attribute များကို အလိုအလျောက် escape လုပ်ပြီး `!=` ဖြင့် raw HTML ကို ထုတ်ပေးသည်။ tag၊ attribute၊ conditional၊ `each` နှင့် `include` တို့ကို ထောက်ပံ့သည်။
- ထုတ်လုပ်ထားသော function သည် runtime helper function များကိုသာ အားကိုးပြီး Pug module ကို load မလုပ်ပါ။ template parse မအောင်မြင်ပါက `ERR_PUGC_PARSE` ကို throw လုပ်ပြီး လက်ရှိ မထောက်ပံ့သေးသော node type ကို တွေ့ပါက `ERR_PUGC_UNSUPPORTED` ကို throw လုပ်သည်။

### domCompile

default entry `@webc.site/pugc` မှ `domCompile`၊ `domCompileFile` တို့ကို import လုပ်သည်။

- `domCompile(src, filename = 'tpl.pug', basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` သည် standalone ESM module string အဖြစ် compile လုပ်သည်။ `filename` နှင့် `basedir` သည် `include` များကို ဖြေရှင်းရန် အသုံးပြုပြီး `rt_spec` သည် runtime module specifier ကို သတ်မှတ်ကာ `param_sig` သည် module default export function ၏ parameter signature ကို သတ်မှတ်သည်။
- module သည် default အားဖြင့် `(p, s, c, h) => [frag, node_li, patch, unmount]` ကို export လုပ်သည်။ `frag` သည် page ထဲ တိုက်ရိုက် ထည့်သွင်းနိုင်သော document fragment ဖြစ်ပြီး `node_li` သည် static skeleton node များဖြစ်ကာ `patch(...args)` သည် text၊ attribute၊ conditional နှင့် list များကို in-place ဖြင့် update လုပ်ပေးပြီး `unmount()` သည် child node များကို သန့်စင်ပေးသည်။
- `domCompileFile(file_path, basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` သည် template file ကို ဖတ်၍ compile လုပ်သည်။ `basedir` ဟာကွာနေလျှင် template မှာရှိသည့် directory ကို အသုံးပြုသည်။
- list များကို compile ပြီးနောက် key အပေါ်အခြေခံ၍ node များကို ပြန်လည်အသုံးပြုသည်။ virtual DOM မရှိဘဲ runtime တွင် helper function များကိုသာ import လုပ်သည်။

### pugAstParse နှင့် pugFileParse

`@webc.site/pugc/parse.js` မှ `pugAstParse`၊ `pugFileParse` တို့ကို import လုပ်သည်။

- `pugAstParse(src, filename = 'tpl.pug', basedir = '')` သည် source string ကို parse လုပ်ပြီး `pug-load` ဖြင့် `include` များကို expand လုပ်ကာ flattened Pug AST ကို ပြန်အပ်သည်။ parse မအောင်မြင်ပါက `[ERR_PUGC_PARSE, filename, message]` ကို throw လုပ်သည်။
- `pugFileParse(file_path, basedir = '')` သည် template file ကို ဖတ်၍ parse လုပ်သည်။ `basedir` ဟာကွာနေလျှင် `pug-load` သည် template မှာရှိသည့် directory ကို အသုံးပြုသည်။

### Attribute နှင့် Conditional Helper များ

`@webc.site/pugc/attr.js` မှ အောက်ပါတို့ကို import လုပ်သည်-

- `htmlEsc(val)`- HTML text နှင့် attribute value များကို escape လုပ်သည်။
- `attrHtml(name, val)`- HTML attribute fragment တစ်ခုကို ထုတ်လုပ်သည်။ `null`၊ `undefined` နှင့် `false` မှာ empty string ကို ပြန်အပ်ပြီး `true` မှာ attribute name ကိုသာ ထုတ်ပေးကာ အခြား value များကို escape လုပ်ပြီး double quotes ထဲတွင် ရေးသားသည်။
- `attrParts(attr_li = [], strip_key = false)`- `{ name, val }` attribute list ကို static fragment များနှင့် dynamic expression များအဖြစ် ခွဲထုတ်ကာ `[parts, dynamic_class_li]` ကို ပြန်အပ်သည်။ attribute အစဉ်လိုက်ကို ထိန်းသိမ်းထားပြီး `strip_key` သည် `key` attribute ကို skip လုပ်သည်။

`@webc.site/pugc/analyze.js` မှ `condChain(node)` ကို import လုပ်သည်- nested Pug conditional node များကို `[[test, block], ...]` အဖြစ် expand လုပ်ပေးပြီး နောက်ဆုံး `else` branch တွင် empty string ကို test expression အဖြစ် အသုံးပြုသည်။

### Runtime နှင့် Constants

- `@webc.site/pugc/rt.js` သည် compile output များအတွက် အသုံးပြုသော `$tpl`၊ `$f`၊ `$n`၊ `$t`၊ `$a`၊ `$cls`၊ `$c`၊ `$h`၊ `$if`၊ `$each` နှင့် `$rmBlock` တို့ကို ပံ့ပိုးပေးသည်။
- `$tpl(html)` သည် fragment clone function ကို ပြန်အပ်ပြီး call လုပ်လိုက်လျှင် `[frag, node_li]` ကို ပြန်အပ်သည်။ `$f(node)` နှင့် `$n(node)` သည် ပထမဆုံး child node နှင့် နောက်တစ် sibling node ကို အသီးသီး ရယူသည်။ `$t(node, val)` သည် text ကို update လုပ်ပြီး `$a(el, key, val)` သည် attribute ကို update လုပ်ကာ `$cls(...parts)` သည် class name များကို ပေါင်းစပ်ပေးပြီး `$c(el, val)` သည် `className` ကို သတ်မှတ်ပေးကာ `$h(el, html)` သည် trusted HTML ကို သတ်မှတ်ပေးသည်။
- `$if(anchor, branch_li)` သည် `[update, unmount]` ကို ပြန်ပေးပြီး၊ `update(index, arg_li)` သည် မူလနေရာတွင် အခြေအနေခွဲများကို ပြောင်းလဲကာ ပြန်လည်အသုံးပြုသည်။ `branch_li` ၏ အစိတ်အပိုင်းတစ်ခုစီသည် render instance ကို ပြန်ပေးသည့် ဖန်ရှင်ဖြစ်သည်။ `$each(anchor, itemMake, keyFn)` သည် `[update, unmount]` ကို ပြန်ပေးပြီး၊ `update(list, outer_li)` သည် key ဖြင့် စာရင်းအစိတ်အပိုင်းများကို ပြန်လည်အသုံးပြုသည်။ `keyFn(item, index)` ကို မပါဘဲထားလျှင် index ကို အသုံးပြုသည်။ `$rmBlock(node_li, un_li)` သည် cleanup function များကို အစဉ်လိုက် လုပ်ဆောင်ပြီး node list ကို ဖယ်ရှားသည်။
- `@webc.site/pugc/const.js` သည် `ERR_PUGC_UNSUPPORTED`（50）、`ERR_PUGC_PARSE`（51）、`DEFAULT_RT_SPEC` နှင့် `VOID_TAG_SET` တို့ကို တင်ပို့သည်။
- ကိုဒ်ဘာသာပြန် opcode များဖြစ်သည့် `OP_TEXT`（1）、`OP_ATTR`（2）、`OP_CLS`（3）、`OP_RAW`（4）、`OP_IF`（5）နှင့် `OP_EACH`（6）တို့ကို `analyze.js` နှင့် `dom.js` တို့အကြား intermediate representation ကို ပို့ဆောင်ရန် အသုံးပြုသည်။
