# @webc.site/compile

用 [Yuku](https://www.npmjs.com/package/yuku) 解析 JavaScript 并识别导入绑定，用 [MagicString](https://www.npmjs.com/package/magic-string) 改写源码并生成源映射。

完成三项核心编译任务：重写组件内的 `$i18n` 调用、校验并打包 `.nt` 翻译词条为紧凑语言包、扫描源码的相对及第三方包依赖。

## 使用

演示来自 [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js)：

```js
import { mkdirSync, mkdtempDisposableSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { i18nFile } from '@webc.site/compile'
import { importScan } from '@webc.site/compile/dep_li.js'
import { checkNt, compileNt } from '@webc.site/compile/nt.js'

using tmp = mkdtempDisposableSync(join(tmpdir(), 'webc-compile-'))
const cwd = tmp.path,
  dir = join(cwd, 'ui/Demo'),
  file = join(dir, '_.js'),
  src =
    "import { $i18n } from '../$i18n/_.js'\n" +
    'export default (el, name) => $i18n(hello => { el.textContent = hello(name) })'

for (const [lang, text] of [
  ['zh', '你好，'],
  ['en', 'Hello, ']
]) {
  const folder = join(dir, 'i18n', lang)
  mkdirSync(folder, { recursive: true })
  writeFileSync(join(folder, '_.nt'), 'hello: ' + text + '$[name]\n')
}

await checkNt(['ui'], cwd)
const { manifest, asset_li } = await compileNt(['ui'], { cwd }),
  { code } = await i18nFile(src, file, cwd, 'zh', { mode: 'prod', manifest })

console.log(code, importScan(code, file))
console.log(asset_li.map(({ filename }) => filename))
```

## 接口

### i18nFile

从 `@webc.site/compile` 导入。编译器识别从 `$i18n/_.js` 相对导入的 `$i18n`，支持导入别名。内层函数中同名的参数或局部变量保持原样。宏只能直接调用，接收一个箭头函数。把宏赋给其他变量、传入多个实参或使用解构形参会触发 `ERR_MACRO_ARG`。参数名必须出现在源词典中。

- `i18nFile(code, file_path, root, from_lang, options)` 的 `code` 是模块源码，`file_path` 是模块绝对路径，`root` 是组件根目录，`from_lang` 是源语言。`options` 包含 `mode`、`manifest` 与 `demo_manifest`，`mode` 可为 `dev`、`prod` 或 `comp`，后两项是 `compileNt` 生成的清单。没有导入宏时返回 `undefined`，调用方保留原文。命中宏后返回 `{ code, map }`，独立组件模式 `comp` 不生成源映射，`map` 为 `null`。
- 编译器从当前模块向上查找源词典，到 `demo/` 或项目根目录为止。组件入口和子目录中的辅助模块遵循同一规则。
- 开发模式 `dev` 直接用源词典校验键名，按键名解构，自动从 `$i18n/dev.js` 导入 `i18nDev`。热更新可以调整词条顺序。`devLangCode` 只编译请求的组件和语言。
- 生产回调按源词典的数字下标解构。若 `copy` 的下标为 0、`failed` 为 2，回调 `(failed, copy) => …` 编译为 `({2:failed,0:copy}) => …`。
- 生产模式 `prod` 根据 `manifest` 生成 `i18nReg`，根据 `demo_manifest` 为在线演示生成 `i18nDemo`。独立组件模式 `comp` 使用 `i18nComp(import.meta.url, …)` 定位组件自己的语言包。

从 `@webc.site/compile/intl/compile.js` 导入的语言编译辅助函数：

- `devLangCode(comp_dir, from_lang, lang)`：读取组件源词典和指定语言词条，返回开发模式语言包模块代码。目标语言缺失时使用源语言回退。
- `compRead(dir, from_lang)`：读取组件全部语言，返回 `{ keys, lang_li, fb_li, lang_map }`，没有源词典时返回 `undefined`。`keys` 是键名到数字下标的映射，`lang_map` 是语言到词典对象的映射。

### 独立组件发布

`webc dl` 直接读取各组件自己的词典，复用 `compAssets` 生成语言包，避免递归扫描和混入子目录词条。

从 `@webc.site/compile/pub.js` 导入 `pubCompTransform(code, comp = '', min_css = '', svg_hash_li = [])`。`code` 是待发布模块源码，`comp` 是组件名，省略时按共享块处理，`min_css` 是内联到 `cssLoad` 调用的样式文本，`svg_hash_li` 是需要在模块头部导入的共享 SVG 哈希列表。函数返回改写后的源码字符串，会把下载版的相对路径改写为 CDN 路径，注入 CSS 和共享 SVG，并把导入的 `i18nComp` 调用指向 `./i18n/<comp>/`。

组件的全局默认配置放在同目录的 `default.js`。`webc dl` 保留可编辑源码并收集其依赖，`webc pub` 将入口发布为 `组件名.default.js`，同步重写对 `./_.js` 和其他组件的相对导入。

### 文件与类型工具

从 `@webc.site/compile/fs.js` 导入：

- `posNorm(path_str)`：统一转换为 POSIX 正斜杠路径，空字符串返回 `'.'`。
- `realDir(path_str)`：规范化解析符号链接后的真实目录路径，路径不存在时返回解析后的绝对路径。
- `isDir(path_str)`：判断路径是否存在且为目录。
- `isPathIn(parent, child)`：判断 `child` 是否位于 `parent` 内或与 `parent` 相同。
- `fileCopy(src, dst)`：创建目标父目录并复制文件。
- `sha(input, len = 12, enc = 'base64url')`：计算截断 SHA-256 摘要。
- `csvSplit(li = [])`：拆分逗号分隔并去重去空的参数列表。
- `pkgVerRead(dir, fallback = '0.1.0')`：读取目标目录下 `package.json` 版本号。

从 `@webc.site/compile/escape.js` 导入 `attrEsc(val)`、`htmlEsc(val)` 和 `xmlEsc(val)`，分别用于属性值、HTML 文本和 XML 文本转义。三者都转义 `&`、`<`、`>` 与 `"`，后两者分别把单引号转义为 `&#39;` 和 `&apos;`。

从 `@webc.site/compile/type.js` 导入类型判断函数 `isStr(val)`、`isArr(val)`、`isBuf(val)` 和 `isObj(val)`。它们按构造函数判断基础类型，不使用 `typeof` 或跨 realm 检查。

### 扫描与 AST 工具

从 `@webc.site/compile/scan.js` 导入：

- `dirSubList(dir)`：返回目录下按名称排序、忽略点开头项的子目录名列表。
- `walkFiles(dir, skip_name = '')`：递归返回目录下全部文件路径，可跳过指定名称的顶层项。
- `compScan(ui_root)`：扫描包含 `_.js` 或 `_.styl` 的组件目录，返回 `{ name, dir, demo_file, kind, has_demo, has_js, has_styl, has_export, has_default, has_i18n }` 列表。
- `langScan(ui_root, extra_dir_li = [], from_lang = 'zh', comp_li = null)`：合并组件与额外目录中的语言代码，返回排序去重后的列表。`comp_li` 可传入已有的 `compScan` 结果复用。

从 `@webc.site/compile/ast.js` 导入：

- `jsParse(code, file_path = 'input.js', range = false)` 按模块语法解析源码，返回语法树。传入 `true` 时，每个节点的 `range` 为 `[start, end]`，可直接用于 `code.slice(...node.range)`。语法错误时抛出 `[ERR_MACRO_ARG, file_path, message]`。
- `astVisit(program, handlers)` 按源码顺序深度优先遍历语法树，`handlers` 以节点类型为键。

### compileNt

从 `@webc.site/compile/nt.js` 导入 `compileNt` 和 `checkNt`。目录列表放在第一个参数。每次调用独立读取配置，可以并发编译。

`await compileNt(dir_li, options)` 扫描指定目录下的 `i18n/<语言>/_.nt` 词条并通过 [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) 与 [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) 编译为语言包：

- 可省略 `options`。`cwd` 默认取当前工作目录，`from_lang` 默认为 `zh`，`mode` 默认为 `prod`，`suffix` 默认为 `.js`。
- `accept(dir)` 在进入目录之前决定是否扫描。传入 `dict_map` 可按目录保留已解析词典，供同一次构建复用。站点按最终字节命名资源，设置 `suffix: null` 跳过中间文件名的哈希计算。
- 默认跳过演示。用 `include_demo: true` 包含演示，或用 `demo_only: true` 仅编译演示。仅编译演示时允许没有演示词典，返回空清单和空资源列表。其他模式找不到源词典时报错。
- 输出 ESM 模块，按需内置 HTML 转义。每个 `manifest` 条目包含组件编号 `id`、键名到下标的映射 `keys` 和语言列表 `lang_li`。词典保留所有源语言键，按源文件顺序排列。
- `dev` 按组件输出键名对象，支持热更新时插入和重排词条。`comp` 为独立组件和线上演示输出按下标读取的数组。两者的文件路径均为 `<comp_key>/<lang>.js`。
- `prod` 按语言汇总主组件数组并使用 SHA-256 前 12 位 base64url 作为文件名，缺失词条自动使用源语言回退填充并记入 `diag_li`
- 返回 `{ manifest, asset_li, diag_li }`

### checkNt

`await checkNt(dir_li, cwd, from_lang)` 检查组件和演示词典。省略工作目录时使用当前目录。省略源语言时检查全部语言，指定时只检查该语言。

- 强制每门语言目录内至多存在单一 `_.nt` 文件、键名符合标识符规范且值仅限字符串或字符串数组，并校验 [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) 变量槽位合法性

### 依赖扫描与检查

从 `@webc.site/compile/dep_li.js` 导入：

- `specScan(code, file_path)` 返回相对路径、完整模块名、有无导出和有无默认导出，识别静态导入、再导出及使用字符串或无插值模板的动态导入。
- `importScan(code, file_path = 'input.js')`：解析静态 `import` 与字面量动态 `import()`，返回 `{ rel_li, pkg_li }`，自动去重并过滤 `node:` 与 `bun:` 内置协议

从 `@webc.site/compile/source.js` 导入 `depGraph` 与 `depWalk`。

```js
const [scan, dependencies] = depGraph(root_li, alias_root, expand)
const dirs = depWalk(entry_dirs, dependencies, check)
```

- `root_li` 列出本地和外部组件根目录。`alias_root` 是 `@webc.site/ui/` 指向的目录。软链接保留项目内的逻辑路径。
- `scan(file)` 在每次构建中只解析同一文件一次，保留引用和导出信息，释放语法树。`expand(spec, follow)` 可补充虚拟模块和框架别名对应的文件。
- `dependencies(dir, demo = false, entry_li = [])` 扫描目录和额外入口，返回组件目录到中间路径的映射。默认跳过演示目录，显式导入的演示文件仍参与检查。
- `depWalk` 每到一个新目录，调用 `check(dir, chain)`。结果按依赖在前的顺序排列。扫描覆盖静态导入、再导出、动态导入、资源地址、样式和模板包含。非字面量动态导入须显式标记为运行时加载。

### SVG 资源工具

- `@webc.site/compile/svgDataUrl.js` 默认导出 `svgDataUrl(source)`：压缩简单 SVG 的空白和引号，返回可直接写入 CSS 的 `data:image/svg+xml,` 地址。含文本、CDATA 或混合引号时保留原始结构。
- `@webc.site/compile/svgShare.js` 默认导出 `svgShare(css_map, share)`：`css_map` 是资源键到 CSS 文本的映射，`share(hash, definition, owner_set)` 接收共享 SVG 定义的哈希、`--w_<hash>` 变量定义和所属资源键集合。单个资源重复使用时留在自己的样式表内，多个资源共用的定义交给回调处理，函数原地改写 `css_map`。

### 错误码与常量

从 `@webc.site/compile/const.js` 导入：

- 数值错误码：`ERR_NT_NESTED`（1）、`ERR_NT_KEY`（2）、`ERR_NT_VAR`（3）、`ERR_MACRO_ARG`（4）、`ERR_KEY_MISSING`（5）、`ERR_NT_MULTI`（6）、`ERR_NT_EMPTY`（7）
- 模式常量：`MODE_DEV`、`MODE_COMP`、`MODE_PROD`
