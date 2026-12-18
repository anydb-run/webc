# Pug ସମରୂପ କମ୍ପାଇଲେସନ୍ ଓ ଇନ୍କ୍ରିମେଣ୍ଟାଲ୍ DOM ଅପଡେଟ୍

Pug ଟେମ୍ପ୍ଲେଟ୍‌କୁ ସର୍ଭର-ସାଇଡ୍ HTML ରେଣ୍ଡରିଂ ଫଙ୍କସନ୍ ଏବଂ ବ୍ରାଉଜର୍-ସାଇଡ୍ ସୂକ୍ଷ୍ମ-ସ୍ତରୀୟ DOM ଅପଡେଟ୍ ମଡ୍ୟୁଲ୍‌ରେ କମ୍ପାଇଲ୍ କରାଯାଏ। ବ୍ରାଉଜର୍ ଆଉଟପୁଟ୍‌ରେ Pug ପାର୍ସର୍ ନଥାଏ; ଏହା କେବଳ ହାଲୁକା ରନ୍‌ଟାଇମ୍‌ ଉପରେ ନିର୍ଭର କରେ।

## ବ୍ୟବହାର

ଉଦାହରଣଟି [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/pugc/examples/basic.js)ରୁ ନିଆଯାଇଛି:

```js
import { domCompile } from '@webc.site/pugc'
import { ssrCompile } from '@webc.site/pugc/ssr.js'

// ଏକେ Pug ଟେମ୍ପ୍ଲେଟ୍‌ରୁ ସର୍ଭର-ସାଇଡ୍ HTML ଏବଂ ବ୍ରାଉଜର୍ ଇନ୍କ୍ରିମେଣ୍ଟାଲ୍ ଅପଡେଟ୍ ମଡ୍ୟୁଲ୍—ଉଭୟ ଏକାସାଙ୍ଗେ ତିଆରି ହୁଏ
const src = [
    '- const [title, item_li] = p',
    'section.Card',
    '  h1= title',
    '  ul',
    '    each item in item_li',
    '      li= item'
  ].join('\n'),
  render = ssrCompile(src)

console.log(render(['କମ୍ପୋନେଣ୍ଟ', ['A', 'B']]))
console.log(domCompile(src).split('\n')[0])
```

## ଇଣ୍ଟରଫେସ୍

### ssrCompile

`@webc.site/pugc/ssr.js`ରୁ `ssrCompile` ଏବଂ `ssrCompileFile` ଇମ୍ପୋର୍ଟ କରନ୍ତୁ।

- `ssrCompile(src, filename = 'tpl.pug', basedir = '', param_li = ['p', 's', 'c', 'h'])` Pug ସୋର୍ସ କୋଡ୍‌କୁ କମ୍ପାଇଲ୍ କରି `(...args) => html` ରେଣ୍ଡରିଂ ଫଙ୍କସନ୍ ଫେରାଏ। `filename` ଆପେକ୍ଷିକ `include` ପାର୍ସ କରିବା ପାଇଁ ବ୍ୟବହୃତ, `basedir` ଇନ୍କ୍ଲୁଡ୍ ପାଥ୍‌ର ବେସ୍ ଡିରେକ୍ଟୋରି ଏବଂ `param_li` ରେଣ୍ଡରିଂ ଫଙ୍କସନ୍‌ର ପାରାମିଟର୍ ନାମ ନିର୍ଦ୍ଦିଷ୍ଟ କରେ।
- `ssrCompileFile(file_path, basedir = '', param_li = ['p', 's', 'c', 'h'])` ସିଧାସଳଖ ଟେମ୍ପ୍ଲେଟ୍ ଫାଇଲ୍‌କୁ ପଢ଼ି କମ୍ପାଇଲ୍ କରେ; `basedir` ଖାଲି ଥିଲେ ଟେମ୍ପ୍ଲେଟ୍‌ର ଡିରେକ୍ଟୋରି ବ୍ୟବହୃତ ହୁଏ।
- ଡିଫଲ୍ଟ ପାରାମିଟର୍ ହେଉଛି `['p', 's', 'c', 'h']`। ଟେମ୍ପ୍ଲେଟ୍‌ରେ `- const [...] = p` ବ୍ୟବହାର କରି ପେଜ୍ ଡାଟା ନେଇହେବ। ଡାଇନାମିକ୍ ଟେକ୍ସଟ୍ ଓ ଆଟ୍ରିବ୍ୟୁଟ୍‌ଗୁଡ଼ିକ ସ୍ୱୟଂଚାଳିତ ଭାବେ ଏସ୍କେପ୍ ହୁଏ, ଆଉ `!=` ମୂଳ HTML ଆଉଟପୁଟ୍ କରେ। ଟ୍ୟାଗ୍, ଆଟ୍ରିବ୍ୟୁଟ୍, କଣ୍ଡିସନ୍, `each` ଏବଂ `include` ସମର୍ଥିତ।
- ତିଆରି ଫଙ୍କସନ୍ କେବଳ ରନ୍‌ଟାଇମ୍ ସହାୟକ ଫଙ୍କସନ୍‌ଗୁଡ଼ିକ ଉପରେ ନିର୍ଭର କରେ; Pug ମଡ୍ୟୁଲ୍ ଲୋଡ୍ କରାଯାଏ ନାହିଁ। ଟେମ୍ପ୍ଲେଟ୍ ପାର୍ସିଂ ବିଫଳ ହେଲେ `ERR_PUGC_PARSE` ଏବଂ ଅସମର୍ଥିତ ନୋଡ୍ ପ୍ରକାର ମିଳିଲେ `ERR_PUGC_UNSUPPORTED` ଥ୍ରୋ ହୁଏ।

### domCompile

ଡିଫଲ୍ଟ ଏଣ୍ଟ୍ରି `@webc.site/pugc`ରୁ `domCompile` ଏବଂ `domCompileFile` ଇମ୍ପୋର୍ଟ କରନ୍ତୁ।

- `domCompile(src, filename = 'tpl.pug', basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` ଏହାକୁ ଏକ ସ୍ୱାଧୀନ ESM ମଡ୍ୟୁଲ୍ ଷ୍ଟ୍ରିଙ୍ଗ୍‌ରେ କମ୍ପାଇଲ୍ କରେ। `filename` ଏବଂ `basedir` `include` ପାର୍ସିଂ ପାଇଁ ବ୍ୟବହୃତ, `rt_spec` ରନ୍‌ଟାଇମ୍ ମଡ୍ୟୁଲ୍ ସ୍ପେସିଫାୟର୍ ନିର୍ଦ୍ଦିଷ୍ଟ କରେ ଏବଂ `param_sig` ମଡ୍ୟୁଲ୍‌ର ଡିଫଲ୍ଟ ଏକ୍ସପୋର୍ଟ ଫଙ୍କସନ୍‌ର ପାରାମିଟର୍ ସିଗ୍ନେଚର୍ ନିର୍ଦ୍ଦିଷ୍ଟ କରେ।
- ମଡ୍ୟୁଲ୍‌ର ଡିଫଲ୍ଟ ଏକ୍ସପୋର୍ଟ ହେଉଛି `(p, s, c, h) => [frag, node_li, patch, unmount]`। `frag` ହେଉଛି ସିଧାସଳଖ ପେଜ୍‌ରେ ଇନ୍‌ସର୍ଟ କରିହେବା ଡକ୍ୟୁମେଣ୍ଟ ଫ୍ରାଗ୍ମେଣ୍ଟ, `node_li` ଷ୍ଟାଟିକ୍ ସ୍କେଲେଟନ୍ ନୋଡ୍‌ଗୁଡ଼ିକର ଆରେ, `patch(...args)` ଟେକ୍ସଟ୍, ଆଟ୍ରିବ୍ୟୁଟ୍, କଣ୍ଡିସନ୍ ଓ ଲିଷ୍ଟକୁ ଇନ୍-ପ୍ଲେସ୍ ଅପଡେଟ୍ କରେ, ଆଉ `unmount()` ସବ୍‌ନୋଡ୍‌ଗୁଡ଼ିକୁ କ୍ଲିୟର୍ କରେ।
- `domCompileFile(file_path, basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` ଟେମ୍ପ୍ଲେଟ୍ ଫାଇଲ୍‌କୁ ପଢ଼ି କମ୍ପାଇଲ୍ କରେ; `basedir` ଖାଲି ଥିଲେ ଟେମ୍ପ୍ଲେଟ୍‌ର ଡିରେକ୍ଟୋରି ବ୍ୟବହୃତ ହୁଏ।
- ଲିଷ୍ଟ କମ୍ପାଇଲ୍ ହେବା ପରେ ନୋଡ୍‌ଗୁଡ଼ିକୁ କି-ଆଧାରିତ ଭାବେ ପୁନଃବ୍ୟବହାର କରାଯାଏ; ଭର୍ଚୁଆଲ୍ DOM ନାହିଁ ଏବଂ ରନ୍‌ଟାଇମ୍‌ରେ କେବଳ ସହାୟକ ଫଙ୍କସନ୍‌ଗୁଡ଼ିକ ଇମ୍ପୋର୍ଟ ହୁଏ।

### pugAstParse ଏବଂ pugFileParse

`@webc.site/pugc/parse.js`ରୁ `pugAstParse` ଏବଂ `pugFileParse` ଇମ୍ପୋର୍ଟ କରନ୍ତୁ।

- `pugAstParse(src, filename = 'tpl.pug', basedir = '')` ସୋର୍ସ ଷ୍ଟ୍ରିଙ୍ଗ୍‌କୁ ପାର୍ସ କରେ ଏବଂ `pug-load` ମାଧ୍ୟମରେ `include`କୁ ଏକ୍ସପାଣ୍ଡ କରେ। ଏହା ଫ୍ଲାଟେନ୍ କରାଯାଇଥିବା Pug AST ଫେରାଏ; ପାର୍ସିଂ ବିଫଳ ହେଲେ `[ERR_PUGC_PARSE, filename, message]` ଥ୍ରୋ କରେ।
- `pugFileParse(file_path, basedir = '')` ଟେମ୍ପ୍ଲେଟ୍ ଫାଇଲ୍‌କୁ ପଢ଼ି ପାର୍ସ କରେ; `basedir` ଖାଲି ଥିଲେ `pug-load` ଟେମ୍ପ୍ଲେଟ୍‌ର ଡିରେକ୍ଟୋରି ବ୍ୟବହାର କରେ।

### ଆଟ୍ରିବ୍ୟୁଟ୍ ଓ କଣ୍ଡିସନ୍ ସହାୟକ

`@webc.site/pugc/attr.js`ରୁ ନିମ୍ନଲିଖିତଗୁଡ଼ିକ ଇମ୍ପୋର୍ଟ କରନ୍ତୁ:

- `htmlEsc(val)`: HTML ଟେକ୍ସଟ୍ ଓ ଆଟ୍ରିବ୍ୟୁଟ୍ ମୂଲ୍ୟକୁ ଏସ୍କେପ୍ କରେ।
- `attrHtml(name, val)`: ଏକ HTML ଆଟ୍ରିବ୍ୟୁଟ୍ ଫ୍ରାଗ୍ମେଣ୍ଟ ତିଆରି କରେ। `null`, `undefined` ଏବଂ `false` ଖାଲି ଷ୍ଟ୍ରିଙ୍ଗ୍ ଫେରାଏ; `true` କେବଳ ଆଟ୍ରିବ୍ୟୁଟ୍ ନାମ ଆଉଟପୁଟ୍ କରେ; ଅନ୍ୟ ମୂଲ୍ୟଗୁଡ଼ିକ ଏସ୍କେପ୍ ହୋଇ ଡବଲ୍ କୋଟ୍‌ରେ ଲେଖାଯାଏ।
- `attrParts(attr_li = [], strip_key = false)`: `{ name, val }` ଆଟ୍ରିବ୍ୟୁଟ୍ ଲିଷ୍ଟକୁ ଷ୍ଟାଟିକ୍ ଫ୍ରାଗ୍ମେଣ୍ଟ ଓ ଡାଇନାମିକ୍ ଏକ୍ସପ୍ରେସନ୍‌ରେ ବିଭକ୍ତ କରି `[parts, dynamic_class_li]` ଫେରାଏ ଏବଂ ଆଟ୍ରିବ୍ୟୁଟ୍‌ର କ୍ରମ ବଜାୟ ରଖେ। `strip_key` ଥିଲେ `key` ଆଟ୍ରିବ୍ୟୁଟ୍‌କୁ ଛାଡ଼ିଦିଆଯାଏ।

`@webc.site/pugc/analyze.js`ରୁ `condChain(node)` ଇମ୍ପୋର୍ଟ କରନ୍ତୁ: ଏହା ନେଷ୍ଟେଡ୍ Pug କଣ୍ଡିସନ୍ ନୋଡ୍‌ଗୁଡ଼ିକୁ `[[test, block], ...]`ରେ ଏକ୍ସପାଣ୍ଡ କରେ; ଶେଷ `else` ବ୍ରାଞ୍ଚ୍ ପାଇଁ ଟେଷ୍ଟ ଏକ୍ସପ୍ରେସନ୍ ଭାବେ ଖାଲି ଷ୍ଟ୍ରିଙ୍ଗ୍ ବ୍ୟବହୃତ ହୁଏ।

### ରନ୍‌ଟାଇମ୍ ଓ କନ୍‌ଷ୍ଟାଣ୍ଟ୍

- `@webc.site/pugc/rt.js` କମ୍ପାଇଲ୍ଡ ଆଉଟପୁଟ୍‌ରେ ବ୍ୟବହୃତ `$tpl`, `$f`, `$n`, `$t`, `$a`, `$cls`, `$c`, `$h`, `$if`, `$each` ଏବଂ `$rmBlock` ପ୍ରଦାନ କରେ।
- `$tpl(html)` ଏକ ଫ୍ରାଗ୍ମେଣ୍ଟ କ୍ଲୋନ୍ ଫଙ୍କସନ୍ ଫେରାଏ; ଏହାକୁ କଲ୍ କଲେ `[frag, node_li]` ମିଳେ। `$f(node)` ଏବଂ `$n(node)` ଯଥାକ୍ରମେ ପ୍ରଥମ ସବ୍‌ନୋଡ୍ ଓ ପରବର୍ତ୍ତୀ ସିବଲିଂ ନୋଡ୍ ପଢ଼େ। `$t(node, val)` ଟେକ୍ସଟ୍ ଅପଡେଟ୍ କରେ, `$a(el, key, val)` ଆଟ୍ରିବ୍ୟୁଟ୍ ଅପଡେଟ୍ କରେ, `$cls(...parts)` କ୍ଲାସ୍ ନାମଗୁଡ଼ିକୁ ମର୍ଜ କରେ, `$c(el, val)` `className` ସେଟ୍ କରେ ଏବଂ `$h(el, html)` ବିଶ୍ୱସନୀୟ HTML ସେଟ୍ କରେ।
- `$if(anchor, branch_li)` `[update, unmount]` ଫେରାଏ, `update(index, arg_li)` ମୂଳ ସ୍ଥାନରେ ସ୍ୱିଚ୍ କରି ସର୍ତ୍ତାଧୀନ ଶାଖାକୁ ପୁନର୍ବ୍ୟବହାର କରେ, `branch_li`ର ପ୍ରତ୍ୟେକ ଆଇଟମ୍ ରେଣ୍ଡରିଂ ଇନ୍ଷ୍ଟାନ୍ସ ଫେରାଇବାକୁ ଥିବା ଫଙ୍କସନ୍। `$each(anchor, itemMake, keyFn)` `[update, unmount]` ଫେରାଏ, `update(list, outer_li)` କୀ ଆଧାରରେ ତାଲିକା ଆଇଟମ୍ ପୁନର୍ବ୍ୟବହାର କରେ, `keyFn(item, index)` ବାଦ୍ ଦେଲେ ଇଣ୍ଡେକ୍ସ ବ୍ୟବହୃତ ହୁଏ। `$rmBlock(node_li, un_li)` ପରିଷ୍କାର ଫଙ୍କସନ୍‌ଗୁଡ଼ିକୁ କ୍ରମାନୁସାରେ ଚାଲାଇ ନୋଡ୍ ତାଲିକାକୁ ଅପସାରଣ କରେ।
- `@webc.site/pugc/const.js`ରୁ `ERR_PUGC_UNSUPPORTED`（50）、`ERR_PUGC_PARSE`（51）、`DEFAULT_RT_SPEC` ଓ `VOID_TAG_SET` ଏକ୍ସପୋର୍ଟ କରାଯାଏ।
- କମ୍ପାଇଲ୍ ନିର୍ଦ୍ଦେଶ କୋଡ୍ `OP_TEXT`（1）、`OP_ATTR`（2）、`OP_CLS`（3）、`OP_RAW`（4）、`OP_IF`（5） ଓ `OP_EACH`（6） `analyze.js` ଓ `dom.js` ମଧ୍ୟରେ ମଧ୍ୟବର୍ତ୍ତୀ ପ୍ରତିନିଧିତ୍ୱ ପଠାଇବା ପାଇଁ ବ୍ୟବହୃତ।
