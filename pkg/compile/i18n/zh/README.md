# @webc.site/compile

基于 [oxc-parser](https://www.npmjs.com/package/oxc-parser) 与 [magic-string](https://www.npmjs.com/package/magic-string) 的前端编译期工具库。

完成三项核心编译任务：重写组件内的 `$i18n` 调用、校验并打包 `.nt` 翻译词条为紧凑语言包、扫描源码的相对及第三方包依赖。

## 使用

演示来自 [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js)：

```js
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { i18nTransform } from '@webc.site/compile'
import { importScan } from '@webc.site/compile/deps.js'
import { checkNt, compileNt } from '@webc.site/compile/nt.js'

const SRC =
  "import { $i18n } from '@webc.site/i18n'\n" +
  "import { $txt } from '@webc.site/web'\n" +
  "import helper from './helper.js'\n\n" +
  'export default (el, name) =>\n' +
  '  $i18n((hello) => {\n' +
  '    $txt(el, hello(name) + helper())\n' +
  '  })\n'

// 将 $i18n 回调函数转换为生产态数组下标访问，并生成 source map
const transformed = i18nTransform(
  SRC,
  'ui/Demo/_.js',
  'ui/Demo',
  { hello: 0 },
  true,
  0
)
console.log('transformed:', transformed.changed)

// 提取源码的相对模块路径与第三方 npm 包名
const scanned = importScan(SRC, 'ui/Demo/_.js')
console.log('deps:', scanned)

// 校验并分别构建 Web ESM 与 Lynx JSON 语言包
const work_dir = mkdtempSync(join(tmpdir(), 'webc-compile-ex-'))
try {
  mkdirSync(join(work_dir, 'ui/Demo/i18n/zh'), { recursive: true })
  mkdirSync(join(work_dir, 'ui/Demo/i18n/en'), { recursive: true })
  writeFileSync(
    join(work_dir, 'ui/Demo/i18n/zh/_.nt'),
    'hello: 你好，$[name]\n'
  )
  writeFileSync(
    join(work_dir, 'ui/Demo/i18n/en/_.nt'),
    'hello: Hello, $[name]\n'
  )

  await checkNt({ dir_li: ['ui'], cwd: work_dir, from_lang: 'zh' })
  const web_res = await compileNt({
      dir_li: ['ui'],
      cwd: work_dir,
      from_lang: 'zh',
      target: 'web'
    }),
    lynx_res = await compileNt({
      dir_li: ['ui'],
      cwd: work_dir,
      from_lang: 'zh',
      target: 'lynx'
    })

  console.log(
    'web assets:',
    web_res.asset_li.map((a) => a.filename)
  )
  console.log(
    'lynx assets:',
    lynx_res.asset_li.map((a) => a.filename)
  )
} finally {
  rmSync(work_dir, { recursive: true, force: true })
}
```

## 接口

### i18nTransform

从 `@webc.site/compile` 默认入口导出，签名 `i18nTransform(code, file_path, comp_key, key_map, is_prod = false, comp_id = 0)`：

- 将来自 `@webc.site/i18n` 的 `$i18n` 导入与调用替换为 `i18nReg`（生产模式）或 `i18nDev`（开发模式）
- 校验回调必须为箭头函数且形参均为纯标识符，在作用域链内安全改写未被遮蔽的参数引用（支持对象简写属性扩展如 `{ hello }` -> `{ hello: _l[0] }`）
- 返回 `{ code, map, changed }`；未涉及 `$i18n` 时原样返回 `changed: false`

### 独立组件打包转换

同从 `@webc.site/compile` 默认入口导出：

- `i18nTransformComp(code, file_path, key_map, from_lang, lang_li, base_rel = './i18n/')`：将 `$i18n(...)` 重写为独立 ESM 运行时调用 `i18nComp(import.meta.url, ...)`
- `pubCompTransform(code, comp, min_css = '', svg_hash_li = [])`：将第一步产物中的 `cssLoad` 与 `../` 相对导入改写为发布根目录结构，注入压缩 CSS 与去重 `./svg/<hash>.js` 引用并重定向 `./i18n/<comp>/`

### 文件路径工具

从 `@webc.site/compile/fs.js` 导入：

- `posNorm(path_str)`：统一转换为 POSIX 正斜杠路径
- `realDir(path_str)`：规范化解析符号链接后的真实目录路径
- `isDir(path_str)`：判断路径是否存在且为目录

### compileNt

从 `@webc.site/compile/nt.js` 导入，扫描指定目录下的 `i18n/<语言>/_.nt` 词条并通过 [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) 与 [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) 编译为语言包：

- 接受配置 `{ dir_li, cwd, from_lang = 'zh', target = 'web', mode = 'prod', suffix = '.js', include_demo = false }`
- 支持 `target: 'web'`（输出默认导出 ESM 数组与箭头函数模块，按需内置极简 HTML 转义）与 `target: 'lynx'`（输出紧凑 JSON 片段数组）
- 开发态按 `<comp_key>/<lang>.js` 输出单个组件包；生产态按语言汇总全部组件并使用 SHA-256 前 12 位 base64url 作为文件名，缺失词条自动使用源语言回退填充并记入 `diag_li`
- 返回 `{ manifest, asset_li, diag_li }`

### checkNt

从 `@webc.site/compile/nt.js` 导入，执行静态结构与语法预检：

- 接受配置 `{ dir_li = ['ui'], cwd, from_lang = '', include_demo = true }`
- 强制每门语言目录内至多存在单一 `_.nt` 文件、键名符合标识符规范且值仅限字符串或字符串数组，并校验 [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) 变量槽位合法性

### importScan

从 `@webc.site/compile/deps.js` 导入，`importScan(code, file_path = 'input.js')` 解析静态 `import` 与字面量动态 `import()`：

- 返回 `{ rel_li, pkg_li }`，自动去重并过滤 `node:` 与 `bun:` 内置协议，用于 `webc add` 递归解析组件依赖与包名收集

### 错误码与常量

从 `@webc.site/compile/const.js` 导入：

- 数值错误码：`ERR_NT_NESTED`（1）、`ERR_NT_KEY`（2）、`ERR_NT_VAR`（3）、`ERR_MACRO_ARG`（4）、`ERR_KEY_MISSING`（5）、`ERR_NT_MULTI`（6）、`ERR_NT_EMPTY`（7）
- 模式与目标常量：`MODE_DEV`、`MODE_PROD`、`TARGET_WEB`、`TARGET_LYNX`、`IDENT_RE`
