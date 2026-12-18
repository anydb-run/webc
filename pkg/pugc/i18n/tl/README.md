# Isomorphikong Kompilasyon ng Pug at Incremental na Pag-update ng DOM

Ikompila ang mga Pug template bilang render function ng server-side HTML at fine-grained DOM update module para sa browser. Ang browser artifact ay hindi kasama ang Pug parser; umaasa lamang ito sa isang magaan na runtime.

## Paggamit

Mula sa demonstrasyon na [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/pugc/examples/basic.js):

```js
import { domCompile } from '@webc.site/pugc'
import { ssrCompile } from '@webc.site/pugc/ssr.js'

// Ang iisang Pug template ay sabay-sabay na nagbibigay ng server-side HTML at browser incremental update module
const src = [
    '- const [title, item_li] = p',
    'section.Card',
    '  h1= title',
    '  ul',
    '    each item in item_li',
    '      li= item'
  ].join('\n'),
  render = ssrCompile(src)

console.log(render(['komponente', ['A', 'B']]))
console.log(domCompile(src).split('\n')[0])
```

## Mga Interpak

### ssrCompile

I-import ang `ssrCompile` at `ssrCompileFile` mula sa `@webc.site/pugc/ssr.js`.

- `ssrCompile(src, filename = 'tpl.pug', basedir = '', param_li = ['p', 's', 'c', 'h'])` ay nagko-compile ng Pug source code at nagbabalik ng `(...args) => html` render function. Ginagamit ang `filename` para i-resolve ang relative `include`, ang `basedir` ay base directory ng mga `include` path, at tinutukoy ng `param_li` ang mga pangalan ng parameter ng render function.
- `ssrCompileFile(file_path, basedir = '', param_li = ['p', 's', 'c', 'h'])` ay direktang nagbabasa at nagko-compile ng template file. Kapag walang laman ang `basedir`, ginagamit nito ang directory kung nasaan ang template.
- Ang default na parameter ay `['p', 's', 'c', 'h']`; maaaring kunin ang page data sa template gamit ang `- const [...] = p`. Awtomatikong naka-escape ang dynamic na teksto at attribute; ang `!=` ay naglalabas ng raw HTML. Sinusuportahan nito ang mga tag, attribute, kondisyon, `each`, at `include`.
- Ang nabuong function ay umaasa lamang sa runtime helper functions at hindi naglo-load ng Pug module. Kapag nabigo ang pag-parse ng template, inilalabas nito ang `ERR_PUGC_PARSE`; kapag nakita ang node type na hindi pa sinusuportahan, inilalabas nito ang `ERR_PUGC_UNSUPPORTED`.

### domCompile

I-import ang `domCompile` at `domCompileFile` mula sa default entry point na `@webc.site/pugc`.

- `domCompile(src, filename = 'tpl.pug', basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` ay nagko-compile para maging standalone na ESM module string. Ginagamit ang `filename` at `basedir` para i-resolve ang `include`, tinutukoy ng `rt_spec` ang runtime module specifier, at tinutukoy ng `param_sig` ang parameter signature ng default export function ng module.
- Ang default export ng module ay `(p, s, c, h) => [frag, node_li, patch, unmount]`. Ang `frag` ay document fragment na direktang maaaring isingit sa page, ang `node_li` ay static na skeleton node, ang `patch(...args)` ay nag-a-update sa orihinal na posisyon ng teksto, attribute, kondisyon, at listahan, at ang `unmount()` ay naglilinis ng mga child node.
- `domCompileFile(file_path, basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` ay nagbabasa at nagko-compile ng template file. Kapag walang laman ang `basedir`, ginagamit nito ang directory kung nasaan ang template.
- Pagkatapos i-compile ang listahan, muling ginagamit ang mga node batay sa key; walang virtual DOM, at ang runtime ay nag-i-import lamang ng mga helper function.

### pugAstParse at pugFileParse

I-import ang `pugAstParse` at `pugFileParse` mula sa `@webc.site/pugc/parse.js`.

- `pugAstParse(src, filename = 'tpl.pug', basedir = '')` ay nagpa-parse sa source string at pinalalawak ang mga `include` gamit ang `pug-load`. Nagbabalik ito ng na-flatten na Pug AST; kapag nabigo ang pag-parse, inilalabas nito ang `[ERR_PUGC_PARSE, filename, message]`.
- `pugFileParse(file_path, basedir = '')` ay nagbabasa at nagpa-parse ng template file. Kapag walang laman ang `basedir`, ginagamit ng `pug-load` ang directory kung nasaan ang template.

### Mga Helper para sa Attribute at Kondisyon

I-import mula sa `@webc.site/pugc/attr.js`:

- `htmlEsc(val)`: Pag-escape ng HTML text at attribute values.
- `attrHtml(name, val)`: Bumubuo ng isang HTML attribute fragment. Kapag `null`, `undefined`, o `false`, nagbabalik ito ng empty string; kapag `true`, pangalan lang ng attribute ang ilalabas; para sa ibang value, i-e-escape ito at isusulat sa loob ng double quotes.
- `attrParts(attr_li = [], strip_key = false)`: Hinahati ang listahan ng `{ name, val }` attribute sa mga static na fragment at dynamic na expression, at nagbabalik ng `[parts, dynamic_class_li]` habang pinapanatili ang pagkakasunod-sunod ng mga attribute. Kung `strip_key` ay `true`, lalaktawan nito ang `key` attribute.

Mula sa `@webc.site/pugc/analyze.js`, i-import ang `condChain(node)`: Pinalalawak nito ang mga nested na Pug condition node para maging `[[test, block], ...]`; para sa huling `else` branch, empty string ang ginagamit bilang test expression.

### Runtime at mga Konstante

- Nagbibigay ang `@webc.site/pugc/rt.js` ng `$tpl`, `$f`, `$n`, `$t`, `$a`, `$cls`, `$c`, `$h`, `$if`, `$each`, at `$rmBlock` na ginagamit ng mga result ng kompilasyon.
- `$tpl(html)` ay nagbabalik ng fragment clone function; kapag tinawag, nagbabalik ito ng `[frag, node_li]`. Kinukuha ng `$f(node)` at `$n(node)` ang unang child node at ang susunod na sibling node. Ina-update ng `$t(node, val)` ang teksto, ina-update ng `$a(el, key, val)` ang attribute, pinagsasama ng `$cls(...parts)` ang mga class name, itinakda ng `$c(el, val)` ang `className`, at itinakda ng `$h(el, html)` ang trusted HTML.
- `$if(anchor, branch_li)` ay nagbabalik ng `[update, unmount]`; ang `update(index, arg_li)` ay nagpapalit sa orihinal na posisyon at muling gumagamit ng conditional branch; ang bawat item sa `branch_li` ay isang function na nagbabalik ng rendering instance. Ang `$each(anchor, itemMake, keyFn)` ay nagbabalik ng `[update, unmount]`; ang `update(list, outer_li)` ay muling gumagamit ng mga list item batay sa key; kung hindi isinama ang `keyFn(item, index)`, gagamitin ang index. Ang `$rmBlock(node_li, un_li)` ay sunud-sunod na nagpapatakbo ng mga cleanup function at nag-aalis ng listahan ng mga node.
- Ang `@webc.site/pugc/const.js` ay nag-e-export ng `ERR_PUGC_UNSUPPORTED`（50）、`ERR_PUGC_PARSE`（51）、`DEFAULT_RT_SPEC` at `VOID_TAG_SET`.
- Ang mga compile instruction code na `OP_TEXT`（1）、`OP_ATTR`（2）、`OP_CLS`（3）、`OP_RAW`（4）、`OP_IF`（5）at `OP_EACH`（6）ay ginagamit para magpasa ng intermediate representation sa pagitan ng `analyze.js` at `dom.js`.
