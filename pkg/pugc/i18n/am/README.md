# የPug ተመሳሳይ አርክቴክቸር ኮምፓይል እና የDOM እድገታዊ ማዘመን

የPug ቴምፕሌቶችን ወደ የሰርቨር የHTML ሪንደር ፋንክሽን እና ወደ የብራውዘር ዝርዝር-ደረጃ የDOM ማዘመን ሞዱል ይቀርጻሉ። የብራውዘር ውጤት Pug ፓርሰርን አያካትትም፤ በቀላል የሪንታይም ላይ ብቻ ይመሰረታል።

## አጠቃቀም

ምሳሌው ከ [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/pugc/examples/basic.js) የተወሰደ ነው፦

```js
import { domCompile } from '@webc.site/pugc'
import { ssrCompile } from '@webc.site/pugc/ssr.js'

// ተመሳሳይ የPug ቴምፕሌት በአንድ ጊዜ የሰርቨር HTML እና የብራውዘር እድገታዊ ማዘመን ሞዱል ይፈጥራል
const src = [
    '- const [title, item_li] = p',
    'section.Card',
    '  h1= title',
    '  ul',
    '    each item in item_li',
    '      li= item'
  ].join('\n'),
  render = ssrCompile(src)

console.log(render(['ክፍል', ['A', 'B']]))
console.log(domCompile(src).split('\n')[0])
```

## መገናኛ

### ssrCompile

ከ `@webc.site/pugc/ssr.js` `ssrCompile` እና `ssrCompileFile`ን ያስገቡ።

- `ssrCompile(src, filename = 'tpl.pug', basedir = '', param_li = ['p', 's', 'c', 'h'])` የPug ምንጭን ይቀርጻል፣ `(...args) => html` የሆነ ሪንደር ፋንክሽን ይመልሳል። `filename` አካባባዊ `include` ለመተርጎም ይጠቅማል፣ `basedir` የክፍያ መንገድ መሠረታዊ ዳይሬክቶሪ ሲሆን `param_li` የሪንደር ፋንክሽንን የፋንክሽን መለኪያ ስሞች ይወስናል።
- `ssrCompileFile(file_path, basedir = '', param_li = ['p', 's', 'c', 'h'])` ቴምፕሌት ፋይልን በቀጥታ አንብቦ ይቀርጻል፤ `basedir` ባዶ ከሆነ የቴምፕሌቱ ዳይሬክቶሪ ይጠቀማል።
- ነባሪ መለኪያዎች `['p', 's', 'c', 'h']` ናቸው፤ በቴምፕሌት ውስጥ `- const [...] = p` ተጠቅመው የገጽ መረጃ መውሰድ ይቻላል። ዳይናሚክ ጽሑፎችና ባህሪያት በራሳቸው ይሸፈናሉ፣ `!=` ደግሞ የመጀመሪያውን HTML ይመልሳል። መለያዎች፣ ባህሪያት፣ ሁኔታዎች፣ `each` እና `include` ይደገፋሉ።
- የተፈጠረው ፋንክሽን ለሪንታይም ረዳት ፋንክሽኖች ብቻ ይመሰረታል፣ Pug ሞዱልን አይጫንም። የቴምፕሌት ትንተና ካልተሳካ `ERR_PUGC_PARSE` ይለቃል፣ ጊዜያዊ ለማይደገፉ የኖድ ዓይነት ከተገኘ `ERR_PUGC_UNSUPPORTED` ይለቃል።

### domCompile

ከነባሪው የግብዓት `@webc.site/pugc` `domCompile` እና `domCompileFile`ን ያስገቡ።

- `domCompile(src, filename = 'tpl.pug', basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` ለብቻው የሚሠራ ESM ሞዱል ስትሪንግ ይቀርጻል። `filename` እና `basedir` `include`ን ለመተርጎም ይጠቅማሉ፣ `rt_spec` የሪንታይም ሞዱል መግለጫ ይወስናል፣ `param_sig` ደግሞ በሞዱሉ ነባሪ ውጤት ፋንክሽን የፋንክሽን ምልክት ይወስናል።
- ሞዱሉ በነባሪ `(p, s, c, h) => [frag, node_li, patch, unmount]` ይመልሳል። `frag` በቀጥታ ወደ ገጽ ሊገባ የሚችል የሰነድ ክፍል ሲሆን፣ `node_li` ቋሚ የስኬሎን ኖዶች ዝርዝር ነው፤ `patch(...args)` ጽሑፎችን፣ ባህሪያትን፣ ሁኔታዎችን እና ዝርዝሮችን በቦታው ያዘምናል፣ `unmount()` ደግሞ ሕፃን ኖዶችን ያጽዳል።
- `domCompileFile(file_path, basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` ቴምፕሌት ፋይልን አንብቦ ይቀርጻል፤ `basedir` ባዶ ከሆነ የቴምፕሌቱ ዳይሬክቶሪ ይጠቀማል።
- ዝርዝሮች ከቀረጹ በኋላ ኖዶች በቁልፍ እንደገና ይጠቀማሉ፤ ምናባዊ DOM የለም፣ ሪንታይምም ረዳት ፋንክሽኖችን ብቻ ያስገባል።

### pugAstParse እና pugFileParse

ከ `@webc.site/pugc/parse.js` `pugAstParse` እና `pugFileParse`ን ያስገቡ።

- `pugAstParse(src, filename = 'tpl.pug', basedir = '')` የምንጭ ስትሪንግን ይተነትናል፣ በ `pug-load` ረድትም `include`ን ያስፋፋል፤ የተዋሃደ የPug ASTን ይመልሳል። ትንተና ካልተሳካ `[ERR_PUGC_PARSE, filename, message]` ይለቃል።
- `pugFileParse(file_path, basedir = '')` ቴምፕሌት ፋይልን አንብቦ ይተነትናል፤ `basedir` ባዶ ከሆነ `pug-load` የቴምፕሌቱን ዳይሬክቶሪ ይጠቀማል።

### የባህሪያት እና ሁኔታዎች ረዳት

ከ `@webc.site/pugc/attr.js` ይህን ያስገቡ፦

- `htmlEsc(val)`፦ የHTML ጽሑፎችን እና የባህሪያትን እሴቶች ይሸፍናል።
- `attrHtml(name, val)`፦ የአንድን HTML ባህሪ ክፍል ይፈጥራል። `null`፣ `undefined` እና `false` ባዶ ስትሪንግ ይመልሳሉ፣ `true` የባህሪውን ስም ብቻ ይመልሳል፣ ሌሎች እሴቶችም ከተሸፈኑ በኋላ በሁለት ጥቅሎች ውስጥ ይጻፋሉ።
- `attrParts(attr_li = [], strip_key = false)`፦ የ `{ name, val }` ባህሪያትን ዝርዝር ወደ ቋሚ ክፍሎች እና ዳይናሚክ አገላለጾች ይከፋፍላል፤ `[parts, dynamic_class_li]`ን �

ከ `@webc.site/pugc/analyze.js` ውስጥ `condChain(node)`ን ያስገቡ፦ የተወላለፉ የPug ሁኔታ ኖዶችን ወደ `[[test, block], ...]` ያስፋፋ፤ የመጨረሻው `else` ቅርንጫፍ እንደ ሙከራ አገላለጽ ባዶ ስትሪንግ ይጠቀማል።

### ሩንታይም እና ቋሚዎች

- `@webc.site/pugc/rt.js` ለተሞረቀው ውጤት የሚጠቀሙትን `$tpl`፣ `$f`፣ `$n`፣ `$t`፣ `$a`፣ `$cls`፣ `$c`፣ `$h`፣ `$if`፣ `$each` እና `$rmBlock` ይሰጣል።
- `$tpl(html)` የፍራግመንት ክሎን ፈንክሽንን ይመልሳል፣ ከተጠቀሰ በኋላ `[frag, node_li]`ን ይመልሳል። `$f(node)` እና `$n(node)` የመጀመሪያውን ሥር ጠርዝን እና የሚቀጥለውን ወንድ ጠርዝ ይንበባሉ። `$t(node, val)` ጽሑፍን ያዘምናል፣ `$a(el, key, val)` ባህሪን ያዘምናል፣ `$cls(...parts)` የክፍል ስሞችን ያዋህዳል፣ `$c(el, val)` `className`ን ይወስናል፣ `$h(el, html)` የታመነ HTMLን ይወስናል።
- `$if(anchor, branch_li)` `[update, unmount]`ን ይመልሳል፤ `update(index, arg_li)` በዚያው ቦታ ሁኔታዊ ቅርንጫፎችን በመቀየር እና በእንደገና መጠቀም ያቀይራል፤ የ`branch_li` እያንዳንዱ አባል የማቅረቢያ ኢንስታንስን የሚመልስ ፈንክሽን ነው። `$each(anchor, itemMake, keyFn)` `[update, unmount]`ን ይመልሳል፤ `update(list, outer_li)` በቁልፍ የዝርዝር ነገሮችን እንደገና ይጠቀማል፤ `keyFn(item, index)` ከተዘለለ ኢንዴክሱን ይጠቀማል። `$rmBlock(node_li, un_li)` የማጽዳት ፈንክሽኖችን በተከታታይ አፈጻጸሞ የኖድ ዝርዝሩን ያስወግዳል።
- `@webc.site/pugc/const.js` `ERR_PUGC_UNSUPPORTED`（50）、`ERR_PUGC_PARSE`（51）、`DEFAULT_RT_SPEC` እና `VOID_TAG_SET`ን ያውጣል።
- የኮምፓይለሽን ትእዛዝ ኮዶች `OP_TEXT`（1）、`OP_ATTR`（2）、`OP_CLS`（3）、`OP_RAW`（4）、`OP_IF`（5）እና `OP_EACH`（6）በ`analyze.js` እና `dom.js` መካከል መካከለኛ ውክልና ለማስተላለፍ ይጠቀማሉ።
