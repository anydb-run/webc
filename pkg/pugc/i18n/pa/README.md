# Pug ਆਈਸੋਮੋਰਫਿਕ ਕੰਪਾਇਲੇਸ਼ਨ ਅਤੇ ਇਨਕ੍ਰਿਮੈਂਟਲ DOM ਅੱਪਡੇਟ

Pug ਟੈਂਪਲੇਟਾਂ ਨੂੰ ਸਰਵਰ-ਸਾਈਡ HTML ਰੈਂਡਰ ਫੰਕਸ਼ਨ ਅਤੇ ਬਰਾਊਜ਼ਰ-ਸਾਈਡ ਫਾਈਨ-ਗ੍ਰੇਨਡਿਟੀ DOM ਅੱਪਡੇਟ ਮੋਡਿਊਲਾਂ ਵਿੱਚ ਕੰਪਾਈਲ ਕਰਦਾ ਹੈ। ਬਰਾਊਜ਼ਰ ਆਉਟਪੁੱਟ ਵਿੱਚ Pug ਪਾਰਸਰ ਨਹੀਂ ਹੁੰਦਾ, ਸਿਰਫ਼ ਹਲਕੇ ਰਨਟਾਈਮ 'ਤੇ ਨਿਰਭਰ ਕਰਦਾ ਹੈ।

## ਵਰਤੋਂ

ਡਿਮੋ [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/pugc/examples/basic.js) ਤੋਂ:

```js
import { domCompile } from '@webc.site/pugc'
import { ssrCompile } from '@webc.site/pugc/ssr.js'

// ਇੱਕੋ Pug ਟੈਂਪਲੇਟੋਂ ਸਰਵਰ-ਸਾਈਡ HTML ਅਤੇ ਬਰਾਊਜ਼ਰ ਇਨਕ੍ਰਿਮੈਂਟਲ ਅੱਪਡੇਟ ਮੋਡਿਊਲ ਦੋਵੇਂ ਬਣਦੇ ਹਨ
const src = [
    '- const [title, item_li] = p',
    'section.Card',
    '  h1= title',
    '  ul',
    '    each item in item_li',
    '      li= item'
  ].join('\n'),
  render = ssrCompile(src)

console.log(render(['ਕੰਪੋਨੈਂਟ', ['A', 'B']]))
console.log(domCompile(src).split('\n')[0])
```

## ਇੰਟਰਫ਼ੇਸ

### ssrCompile

`@webc.site/pugc/ssr.js` ਤੋਂ `ssrCompile`, `ssrCompileFile` ਇੰਪੋਰਟ ਕਰੋ।

- `ssrCompile(src, filename = 'tpl.pug', basedir = '', param_li = ['p', 's', 'c', 'h'])` Pug ਸੋਰਸ ਕੋਡ ਕੰਪਾਈਲ ਕਰਦਾ ਹੈ, `(...args) => html` ਰੈਂਡਰ ਫੰਕਸ਼ਨ ਪ੍ਰਤਿਸੰਧਿਤ ਕਰਦਾ ਹੈ। `filename` ਰਿਲੇਟਿਵ `include` ਪਾਰਸ ਕਰਨ ਲਈ ਹੈ, `basedir` ਸਮਾਵੇਸ਼ਨ ਪਾਥ ਦੀ ਮੂਲ ਡਾਇਰੈਕਟਰੀ ਹੈ, `param_li` ਰੈਂਡਰ ਫੰਕਸ਼ਨ ਦੇ ਪੈਰਾਮੀਟਰ ਨਾਮ ਨਿਰਦੇਸ਼ਿਤ ਕਰਦਾ ਹੈ।
- `ssrCompileFile(file_path, basedir = '', param_li = ['p', 's', 'c', 'h'])` ਸਿੱਧਾ ਟੈਂਪਲੇਟ ਫ਼ਾਈਲ ਪੜ੍ਹ ਕੇ ਕੰਪਾਈਲ ਕਰਦਾ ਹੈ, `basedir` ਖਾਲੀ ਹੋਣ 'ਤੇ ਟੈਂਪਲੇਟ ਦੀ ਮੌਜੂਦਾ ਡਾਇਰੈਕਟਰੀ ਵਰਤੀ ਜਾਂਦੀ ਹੈ।
- ਡਿਫੌਲਟ ਪੈਰਾਮੀਟਰ `['p', 's', 'c', 'h']` ਹੈ, ਟੈਂਪਲੇਟ ਵਿੱਚ `- const [...] = p` ਨਾਲ ਪੇਜ ਡਾਟਾ ਕੱਢਿਆ ਜਾ ਸਕਦਾ ਹੈ। ਡਾਈਨਾਮਿਕ ਟੈਕਸਟ ਅਤੇ ਐਤਰਿਬਿਊਟ ਆਪ-ਆਪ ਨੂੰ ਏਸਕੇਪ ਕੀਤੇ ਜਾਂਦੇ ਹਨ, `!=` ਕੱਚਾ HTML ਪ੍ਰਿੰਟ ਕਰਦਾ ਹੈ। ਟੈਗ, ਐਤਰਿਬਿਊਟ, ਸ਼ਰਤਾਂ, `each` ਅਤੇ `include` ਦਾ ਸਮਰਥਨ ਹੈ।
- ਬਣਾਈ ਗਈ ਫੰਕਸ਼ਨ ਸਿਰਫ਼ ਰਨਟਾਈਮ ਮਦਦਗੀਰ ਫੰਕਸ਼ਨਾਂ 'ਤੇ ਨਿਰਭਰ ਕਰਦੀ ਹੈ, Pug ਮੋਡਿਊਲ ਲੋਡ ਨਹੀਂ ਕਰਦੀ। ਟੈਂਪਲੇਟ ਪਾਰਸਿੰਗ ਫੇਲ ਹੋਣ 'ਤੇ `ERR_PUGC_PARSE` ਥ੍ਰੋ ਹੁੰਦਾ ਹੈ, ਅਸਮਰਥਿਤ ਨੋਡ ਟਾਈਪ ਮਿਲਣ 'ਤੇ `ERR_PUGC_UNSUPPORTED` ਥ੍ਰੋ ਹੁੰਦਾ ਹੈ।

### domCompile

ਡਿਫੌਲਟ ਐਂਟਰੀ `@webc.site/pugc` ਤੋਂ `domCompile`, `domCompileFile` ਇੰਪੋਰਟ ਕਰੋ।

- `domCompile(src, filename = 'tpl.pug', basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` ਨੂੰ ਸੁਤੰਤਰ ESM ਮੋਡਿਊਲ ਸਟ੍ਰਿੰਗ ਵਿੱਚ ਕੰਪਾਈਲ ਕਰਦਾ ਹੈ। `filename` ਅਤੇ `basedir` `include` ਪਾਰਸ ਕਰਨ ਲਈ ਵਰਤੇ ਜਾਂਦੇ ਹਨ, `rt_spec` ਰਨਟਾਈਮ ਮੋਡਿਊਲ ਸਪੈਸੀਫ਼ਾਈਅਰ ਨਿਰਦੇਸ਼ਿਤ ਕਰਦਾ ਹੈ, `param_sig` ਮੋਡਿਊਲ ਦੇ ਡਿਫੌਲਟ ਐਕਸਪੋਰਟ ਫੰਕਸ਼ਨ ਦੇ ਪੈਰਾਮੀਟਰ ਸਿਗਨੇਚਰ ਨਿਰਦੇਸ਼ਿਤ ਕਰਦਾ ਹੈ।
- ਮੋਡਿਊਲ ਦਾ ਡਿਫੌਲਟ ਐਕਸਪੋਰਟ `(p, s, c, h) => [frag, node_li, patch, unmount]` ਹੁੰਦਾ ਹੈ। `frag` ਸਿੱਧਾ ਪੇਜ ਵਿੱਚ ਦਾਖ਼ਲ ਕੀਤਾ ਜਾਣ ਵਾਲਾ ਡਾਕੂਮੈਂਟ ਫ੍ਰੈਗਮੈਂਟ ਹੈ, `node_li` ਸਟੈਟਿਕ ਸਕੈਲੇਟਨ ਨੋਡ ਹੈ, `patch(...args)` ਟੈਕਸਟ, ਐਤਰਿਬਿਊਟ, ਸ਼ਰਤਾਂ ਅਤੇ ਲਿਸਟ ਨੂੰ ਜਗ੍ਹਾ 'ਤੇ ਅੱਪਡੇਟ ਕਰਦਾ ਹੈ, `unmount()` ਬੱਚੇ ਨੋਡਾਂ ਦੀ ਸਫ਼ਾਈ ਕਰਦਾ ਹੈ।
- `domCompileFile(file_path, basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` ਟੈਂਪਲੇਟ ਫ਼ਾਈਲ ਪੜ੍ਹ ਕੇ ਕੰਪਾਈਲ ਕਰਦਾ ਹੈ, `basedir` ਖਾਲੀ ਹੋਣ 'ਤੇ ਟੈਂਪਲੇਟ ਦੀ ਮੌਜੂਦਾ ਡਾਇਰੈਕਟਰੀ ਵਰਤੀ ਜਾਂਦੀ ਹੈ।
- ਲਿਸਟ ਕੰਪਾਇਲ ਕਰਨ 'ਤੇ ਕੀ ਦੇ ਅਧਾਰ 'ਤੇ ਨੋਡ ਰੀਊਜ਼ ਕੀਤੇ ਜਾਂਦੇ ਹਨ; ਵਿਰਟੁਅਲ DOM ਨਹੀਂ, ਰਨਟਾਈਮ ਸਿਰਫ਼ ਮਦਦਗੀਰ ਫੰਕਸ਼ਨਾਂ ਇੰਪੋਰਟ ਕਰਦਾ ਹੈ।

### pugAstParse ਅਤੇ pugFileParse

`@webc.site/pugc/parse.js` ਤੋਂ `pugAstParse`, `pugFileParse` ਇੰਪੋਰਟ ਕਰੋ।

- `pugAstParse(src, filename = 'tpl.pug', basedir = '')` ਸੋਰਸ ਸਟ੍ਰਿੰਗ ਪਾਰਸ ਕਰਦਾ ਹੈ ਅਤੇ `pug-load` ਰਾਹੀਂ `include` ਖੋਲ੍ਹਦਾ ਹੈ, ਫਲੈਟ Pug AST ਪ੍ਰਤਿਸੰਧਿਤ ਕਰਦਾ ਹੈ, ਪਾਰਸਿੰਗ ਫੇਲ ਹੋਣ 'ਤੇ `[ERR_PUGC_PARSE, filename, message]` ਥ੍ਰੋ ਕਰਦਾ ਹੈ।
- `pugFileParse(file_path, basedir = '')` ਟੈਂਪਲੇਟ ਫ਼ਾਈਲ ਪੜ੍ਹ ਕੇ ਪਾਰਸ ਕਰਦਾ ਹੈ, `basedir` ਖਾਲੀ ਹੋਣ 'ਤੇ `pug-load` ਟੈਂਪਲੇਟ ਦੀ ਮੌਜੂਦਾ ਡਾਇਰੈਕਟਰੀ ਵਰਤਦਾ ਹੈ।

### ਐਤਰਿਬਿਊਟ ਅਤੇ ਸ਼ਰਤ ਮਦਦਗੀਰ

`@webc.site/pugc/attr.js` ਤੋਂ ਇੰਪੋਰਟ:

- `htmlEsc(val)`: HTML ਟੈਕਸਟ ਅਤੇ ਐਤਰਿਬਿਊਟ ਮੁੱਲ ਏਸਕੇਪਿੰਗ।
- `attrHtml(name, val)`: ਇੱਕ HTML ਐਤਰਿਬਿਊਟ ਫ੍ਰੈਗਮੈਂਟ ਬਣਾਉਂਦਾ ਹੈ। `null`, `undefined` ਅਤੇ `false` ਖਾਲੀ ਸਟ੍ਰਿੰਗ ਪ੍ਰਤਿਸੰਧਿਤ ਕਰਦੇ ਹਨ, `true` ਸਿਰਫ਼ ਐਤਰਿਬਿਊਟ ਨਾਮ ਪ੍ਰਿੰਟ ਕਰਦਾ ਹੈ, ਬਾਕੀ ਮੁੱਲ ਏਸਕੇਪ ਕਰਕੇ ਡਬਲ ਕੁਆਟੇ ਵਿੱਚ ਲਿਖੇ ਜਾਂਦੇ ਹਨ।
- `attrParts(attr_li = [], strip_key = false)`: `{ name, val }` ਐਤਰਿਬਿਊਟ ਲਿਸਟ ਨੂੰ ਸਟੈਟਿਕ ਫ੍ਰੈਗਮੈਂਟ ਅਤੇ ਡਾਈਨਾਮਿਕ ਐਕਸਪ੍ਰੈਸ਼ਨ ਵਿੱਚ ਵੰਡਦਾ ਹੈ, `[parts, dynamic_class_li]` ਪ੍ਰਤਿਸੰਧਿਤ ਕਰਦਾ ਹੈ, ਐਤਰਿਬਿਊਟ ਕ੍ਰਮ ਬਰਕਰਾਰ ਰੱਖਦਾ ਹੈ। `strip_key` `key` ਐਤਰਿਬਿਊਟ ਛੱਡ ਦਿੰਦਾ ਹੈ।

`@webc.site/pugc/analyze.js` ਤੋਂ `condChain(node)` ਇੰਪੋਰਟ: ਨੈਸਟੇਡ Pug ਸ਼ਰਤ ਨੋਡਾਂ ਨੂੰ `[[test, block], ...]` ਵਿੱਚ ਖੋਲ੍ਹਦਾ ਹੈ, ਅਖੀਰੀ `else` ਬ੍ਰਾਂਚ ਖਾਲੀ ਸਟ੍ਰਿੰਗ ਨੂੰ ਟੈਸਟ ਐਕਸਪ੍ਰੈਸ਼ਨ ਵਜੋਂ ਵਰਤਦਾ ਹੈ।

### ਰਨਟਾਈਮ ਅਤੇ ਕਾਂਸਟੈਂਟ

- `@webc.site/pugc/rt.js` ਕੰਪਾਈਲ ਆਉਟਪੁੱਟ ਵਰਤਦੀਆਂ `$tpl`, `$f`, `$n`, `$t`, `$a`, `$cls`, `$c`, `$h`, `$if`, `$each` ਅਤੇ `$rmBlock` ਪ੍ਰਦਾਨ ਕਰਦਾ ਹੈ।
- `$tpl(html)` ਫ੍ਰੈਗਮੈਂਟ ਕਲੋਨ ਫੰਕਸ਼ਨ ਪ੍ਰਤਿਸੰਧਿਤ ਕਰਦਾ ਹੈ, ਕਾਲ ਕਰਨ 'ਤੇ `[frag, node_li]` ਵਾਪਸ ਕਰਦਾ ਹੈ। `$f(node)` ਅਤੇ `$n(node)` ਪਹਿਲਾ ਬੱਚਾ ਨੋਡ ਅਤੇ ਅਗਲਾ ਭਰਾ ਨੋਡ ਪੜ੍ਹਦੇ ਹਨ। `$t(node, val)` ਟੈਕਸਟ ਅੱਪਡੇਟ ਕਰਦਾ ਹੈ, `$a(el, key, val)` ਐਤਰਿਬਿਊਟ ਅੱਪਡੇਟ ਕਰਦਾ ਹੈ, `$cls(...parts)` ਕਲਾਸ ਨਾਮ ਮਿਲਾਉਂਦਾ ਹੈ, `$c(el, val)` `className` ਸੈੱਟ ਕਰਦਾ ਹੈ, `$h(el, html)` ਭਰੋਸੇਯੋਗ HTML ਸੈੱਟ ਕਰਦਾ ਹੈ।
- `$if(anchor, branch_li)` `[update, unmount]` ਵਾਪਸ ਕਰਦਾ ਹੈ, `update(index, arg_li)` ਮੂਲ ਸਥਾਨ ’ਤੇ ਸਵਿੱਚ ਕਰਕੇ ਸ਼ਰਤੀ ਸ਼ਾਖਾ ਨੂੰ ਮੁੜ ਵਰਤਦਾ ਹੈ, `branch_li` ਦੀ ਹਰ ਆਈਟਮ ਰੈਂਡਰਿੰਗ ਇੰਸਟੈਂਸ ਵਾਪਸ ਕਰਨ ਵਾਲਾ ਫੰਕਸ਼ਨ ਹੈ। `$each(anchor, itemMake, keyFn)` `[update, unmount]` ਵਾਪਸ ਕਰਦਾ ਹੈ, `update(list, outer_li)` ਕੁੰਜੀ ਰਾਹੀਂ ਸੂਚੀ ਦੀਆਂ ਆਈਟਮਾਂ ਨੂੰ ਮੁੜ ਵਰਤਦਾ ਹੈ, `keyFn(item, index)` ਛੱਡਣ ’ਤੇ ਇੰਡੈਕਸ ਵਰਤਿਆ ਜਾਂਦਾ ਹੈ। `$rmBlock(node_li, un_li)` ਕ੍ਰਮਵਾਰ ਸਫ਼ਾਈ ਫੰਕਸ਼ਨ ਨਿਭਾ ਕੇ ਨੋਡਾਂ ਦੀ ਸੂਚੀ ਹਟਾ ਦਿੰਦਾ ਹੈ।
- `@webc.site/pugc/const.js` ਵਿੱਚੋਂ `ERR_PUGC_UNSUPPORTED`（50）、`ERR_PUGC_PARSE`（51）、`DEFAULT_RT_SPEC` ਅਤੇ `VOID_TAG_SET` ਐਕਸਪੋਰਟ ਕੀਤੇ ਜਾਂਦੇ ਹਨ।
- ਕੰਪਾਈਲੇਸ਼ਨ ਇੰਸਟ੍ਰਕਸ਼ਨ ਕੋਡ `OP_TEXT`（1）、`OP_ATTR`（2）、`OP_CLS`（3）、`OP_RAW`（4）、`OP_IF`（5） ਅਤੇ `OP_EACH`（6） `analyze.js` ਅਤੇ `dom.js` ਵਿਚਕਾਰ ਮੱਧਵਰਤੀ ਨਿਰੂਪਣ ਪਹੁੰਚਾਉਣ ਲਈ ਵਰਤੇ ਜਾਂਦੇ ਹਨ।
