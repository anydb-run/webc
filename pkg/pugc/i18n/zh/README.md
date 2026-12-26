# Pug 同构编译与增量 DOM 更新

把 Pug 模板编译为服务端 HTML 渲染函数和浏览器端细粒度 DOM 更新模块。浏览器产物不包含 Pug 解析器，只依赖轻量运行时。

## 使用

演示来自 [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/pugc/examples/basic.js)：

```js
import { domCompile } from '@webc.site/pugc'
import { ssrCompile } from '@webc.site/pugc/ssr.js'

// 同一份 Pug 模板同时生成服务端 HTML 和浏览器增量更新模块
const src = [
    '- const [title, item_li] = p',
    'section.Card',
    '  h1= title',
    '  ul',
    '    each item in item_li',
    '      li= item'
  ].join('\n'),
  render = ssrCompile(src)

console.log(render(['组件', ['A', 'B']]))
console.log(domCompile(src).split('\n')[0])
```

## 接口

### ssrCompile

从 `@webc.site/pugc/ssr.js` 导入 `ssrCompile`、`ssrCompileFile`。

- `ssrCompile(src, filename = 'tpl.pug', basedir = '', param_li = ['p', 's', 'c', 'h'])` 编译 Pug 源码，返回 `(...args) => html` 渲染函数。`filename` 用来解析相对 `include`，`basedir` 为包含路径基准目录，`param_li` 指定渲染函数参数名。
- `ssrCompileFile(file_path, basedir = '', param_li = ['p', 's', 'c', 'h'])` 直接读取模板文件编译，`basedir` 为空时使用模板所在目录。
- 默认参数为 `['p', 's', 'c', 'h']`，可在模板中用 `- const [...] = p` 取出页面数据。动态文本和属性自动转义，`!=` 输出原始 HTML。支持标签、属性、条件、`each` 和 `include`。
- 生成函数只依赖运行时辅助函数，不加载 Pug 模块。模板解析失败抛出 `ERR_PUGC_PARSE`，遇到暂不支持的节点类型抛出 `ERR_PUGC_UNSUPPORTED`。

### domCompile

从默认入口 `@webc.site/pugc` 导入 `domCompile`、`domCompileFile`。

- `domCompile(src, filename = 'tpl.pug', basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` 编译为独立 ESM 模块字符串。`filename` 和 `basedir` 用于解析 `include`，`rt_spec` 指定运行时模块说明符，`param_sig` 指定模块默认导出函数的参数签名。
- 模块默认导出 `(p, s, c, h) => [frag, node_li, patch, unmount]`。`frag` 为可直接插入页面的文档片段，`node_li` 为静态骨架节点，`patch(...args)` 原地更新文本、属性、条件和列表，`unmount()` 清理子节点。
- `domCompileFile(file_path, basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` 读取模板文件编译，`basedir` 为空时使用模板所在目录。
- 列表编译后按键复用节点；没有虚拟 DOM，运行时只导入辅助函数。

### pugAstParse 与 pugFileParse

从 `@webc.site/pugc/parse.js` 导入 `pugAstParse`、`pugFileParse`。

- `pugAstParse(src, filename = 'tpl.pug', basedir = '')` 解析源码字符串并通过 `pug-load` 展开 `include`，返回扁平化后的 Pug AST，解析失败时抛出 `[ERR_PUGC_PARSE, filename, message]`。
- `pugFileParse(file_path, basedir = '')` 读取并解析模板文件，`basedir` 为空时由 `pug-load` 使用模板所在目录。

### 属性与条件辅助

从 `@webc.site/pugc/attr.js` 导入：

- `htmlEsc(val)`：HTML 文本与属性值转义。
- `attrHtml(name, val)`：生成单个 HTML 属性片段。`null`、`undefined` 和 `false` 返回空字符串，`true` 只输出属性名，其他值转义后写入双引号。
- `attrParts(attr_li = [], strip_key = false)`：把 `{ name, val }` 属性列表拆成静态片段与动态表达式，返回 `[parts, dynamic_class_li]`，保留属性顺序。`strip_key` 会跳过 `key` 属性。

从 `@webc.site/pugc/analyze.js` 导入 `condChain(node)`：把嵌套的 Pug 条件节点展开为 `[[test, block], ...]`，最后的 `else` 分支使用空字符串作为测试表达式。

### 运行时与常量

- `@webc.site/pugc/rt.js` 提供编译产物使用的 `$tpl`、`$f`、`$n`、`$t`、`$a`、`$cls`、`$c`、`$h`、`$if`、`$each` 和 `$rmBlock`。
- `$tpl(html)` 返回片段克隆函数，调用后返回 `[frag, node_li]`。`$f(node)` 与 `$n(node)` 读取首个子节点与下一个兄弟节点。`$t(node, val)` 更新文本，`$a(el, key, val)` 更新属性，`$cls(...parts)` 合并类名，`$c(el, val)` 设置 `className`，`$h(el, html)` 设置受信任的 HTML。
- `$if(anchor, branch_li)` 返回 `[update, unmount]`，`update(index, arg_li)` 在原位置切换并复用条件分支，`branch_li` 的每项是返回渲染实例的函数。`$each(anchor, itemMake, keyFn)` 返回 `[update, unmount]`，`update(list, outer_li)` 按键复用列表项，`keyFn(item, index)` 省略时使用下标。`$rmBlock(node_li, un_li)` 依次执行清理函数并移除节点列表。
- `@webc.site/pugc/const.js` 导出 `ERR_PUGC_UNSUPPORTED`（50）、`ERR_PUGC_PARSE`（51）、`DEFAULT_RT_SPEC` 与 `VOID_TAG_SET`。
- 编译指令码 `OP_TEXT`（1）、`OP_ATTR`（2）、`OP_CLS`（3）、`OP_RAW`（4）、`OP_IF`（5）和 `OP_EACH`（6）用于 `analyze.js` 与 `dom.js` 之间传递中间表示。
