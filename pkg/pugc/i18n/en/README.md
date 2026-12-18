# Pug Isomorphic Compilation and Incremental DOM Updates

Compile Pug templates into server-side HTML rendering functions and client-side fine-grained DOM update modules. The browser output does not include the Pug parser and only depends on a lightweight runtime.

## Usage

Demo from [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/pugc/examples/basic.js):

```js
import { domCompile } from '@webc.site/pugc'
import { ssrCompile } from '@webc.site/pugc/ssr.js'

// The same Pug template generates both server-side HTML and a browser-side incremental update module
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

Import `ssrCompile` and `ssrCompileFile` from `@webc.site/pugc/ssr.js`.

- `ssrCompile(src, filename = 'tpl.pug', basedir = '', param_li = ['p', 's', 'c', 'h'])` compiles Pug source code and returns a `(...args) => html` rendering function. `filename` is used to resolve relative `include` statements, `basedir` is the base directory for include paths, and `param_li` specifies the rendering function parameter names.
- `ssrCompileFile(file_path, basedir = '', param_li = ['p', 's', 'c', 'h'])` directly reads and compiles a template file. When `basedir` is empty, the template's own directory is used.
- The default parameters are `['p', 's', 'c', 'h']`. You can extract page data in a template with `- const [...] = p`. Dynamic text and attributes are automatically escaped, while `!=` outputs raw HTML. Supports tags, attributes, conditions, `each`, and `include`.
- The generated function depends only on runtime helper functions and does not load the Pug module. Template parsing failures throw `ERR_PUGC_PARSE`, and unsupported node types throw `ERR_PUGC_UNSUPPORTED`.

### domCompile

Import `domCompile` and `domCompileFile` from the default entry point `@webc.site/pugc`.

- `domCompile(src, filename = 'tpl.pug', basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` compiles into a standalone ESM module string. `filename` and `basedir` are used to resolve `include` statements, `rt_spec` specifies the runtime module specifier, and `param_sig` defines the parameter signature of the module's default export function.
- The module's default export is `(p, s, c, h) => [frag, node_li, patch, unmount]`. `frag` is a document fragment that can be directly inserted into the page, `node_li` is the static skeleton nodes, `patch(...args)` updates text, attributes, conditions, and lists in place, and `unmount()` cleans up child nodes.
- `domCompileFile(file_path, basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` reads and compiles a template file. When `basedir` is empty, the template's own directory is used.
- Compiled lists reuse nodes by key; there is no virtual DOM, and the runtime only imports helper functions.

### pugAstParse and pugFileParse

Import `pugAstParse` and `pugFileParse` from `@webc.site/pugc/parse.js`.

- `pugAstParse(src, filename = 'tpl.pug', basedir = '')` parses a source string and expands `include` statements via `pug-load`, returning a flattened Pug AST. Parsing failures throw `[ERR_PUGC_PARSE, filename, message]`.
- `pugFileParse(file_path, basedir = '')` reads and parses a template file. When `basedir` is empty, `pug-load` uses the template's own directory.

### Attribute and Condition Helpers

Import from `@webc.site/pugc/attr.js`:

- `htmlEsc(val)`: Escapes HTML text and attribute values.
- `attrHtml(name, val)`: Generates a single HTML attribute fragment. `null`, `undefined`, and `false` return an empty string; `true` outputs only the attribute name; other values are escaped and enclosed in double quotes.
- `attrParts(attr_li = [], strip_key = false)`: Splits a list of `{ name, val }` attributes into static fragments and dynamic expressions, returning `[parts, dynamic_class_li]` while preserving attribute order. `strip_key` skips the `key` attribute.

Import `condChain(node)` from `@webc.site/pugc/analyze.js`: Flattens nested Pug condition nodes into `[[test, block], ...]`, with the final `else` branch using an empty string as its test expression.

### Runtime and Constants

- `@webc.site/pugc/rt.js` provides `$tpl`, `$f`, `$n`, `$t`, `$a`, `$cls`, `$c`, `$h`, `$if`, `$each`, and `$rmBlock` for use by compiled output.
- `$tpl(html)` returns a fragment cloning function that, when called, yields `[frag, node_li]`. `$f(node)` and `$n(node)` read the first child node and the next sibling node, respectively. `$t(node, val)` updates text, `$a(el, key, val)` updates attributes, `$cls(...parts)` merges class names, `$c(el, val)` sets `className`, and `$h(el, html)` sets trusted HTML.
- `$if(anchor, branch_li)` returns `[update, unmount]`, where `update(index, arg_li)` toggles and reuses the conditional branch in place, and each item in `branch_li` is a function that returns a rendering instance. `$each(anchor, itemMake, keyFn)` returns `[update, unmount]`, where `update(list, outer_li)` reuses list items by key, and when `keyFn(item, index)` is omitted, the index is used instead. `$rmBlock(node_li, un_li)` sequentially executes cleanup functions and removes the node list.
- `@webc.site/pugc/const.js` exports `ERR_PUGC_UNSUPPORTED` (50), `ERR_PUGC_PARSE` (51), `DEFAULT_RT_SPEC`, and `VOID_TAG_SET`.
- The compile instruction codes `OP_TEXT` (1), `OP_ATTR` (2), `OP_CLS` (3), `OP_RAW` (4), `OP_IF` (5), and `OP_EACH` (6) are used to pass intermediate representations between `analyze.js` and `dom.js`.
