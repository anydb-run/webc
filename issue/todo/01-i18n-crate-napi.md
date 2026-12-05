# 阶段 1：i18n.site 前端语言包 crate、napi 封装与 Docker 发布闭环

本阶段目标是在 `/Users/z/i18n/i18n.site` 中建设前端多语言编译引擎并以 napi 发布到 npm，配合 `@i18n.site/rs.action` 打通无 GitHub Actions 的跨平台编译发布流水线。

## 1. 仓库分工与复用边界

- 文本翻译：直接复用 `/Users/z/i18n/i18n.site` 现有的 `i18n-site` CLI 与 `i18n_napi`（`@i18n.site/sdk`），不重复封装 `i18n_sdk::run`
- 前端语言包编译（新增）：在 `/Users/z/i18n/i18n.site` 新增两个 workspace crate
  - `i18n_nt_js`（纯 Rust lib）：基于 `i18n_nt_parse`、`bfmt`、`lang`、`ihash` 解析组件 `.nt` 词条，完成校验、占位符编译、分桶合并与内容 hash 计算
  - `i18n_nt_napi`（cdylib crate，npm 包名建议 `@i18n.site/nt-js` 或 `@i18n.site/webc-i18n`）：将 `i18n_nt_js` 暴露给 Node/Bun CLI 调用
- 对象存储上传：复用 `/Users/z/i18n/rs/s3up`（`@i18n.site/s3up`）并补齐后缀控制能力

## 2. `.nt` 词条契约与单层约束

每个组件独立目录固定结构：

```text
ui/Copy/
└── i18n/
    ├── zh/
    │   └── _.nt
    └── en/
        └── _.nt
```

编译规则如下（由 `i18n_nt_js` 强制校验）：

- 仅允许单层平铺键值对（仅解析各语言目录下顶层词条；如检测到 `Node::Dict` 嵌套结构或多余模块文件，直接返回明确文件名与行号的诊断错误）
- 词条键名必须合法：复用了 `i18n_nt_parse::valid`，保证与 JS 形参标识符 `$i18n((copy, welcome) => ...)` 一一对应
- 占位符语法复用 `bfmt` 的 `$[var]`（与 `i18n_nt_demo/i18n/zh/home.nt` 一致）：
  - 通过 `bfmt::var_iter` 扫描源语言（fallback）词条中 `$[var]` 首次出现顺序，固定为 JS 函数形参表 `(a, b)`
  - 目标语言词条可以自由调整 `$[var]` 顺序（甚至省略某个变量），编译生成对应的箭头函数体，保证不同语序语言的翻译自然度
  - 非法变量名或译文引用源语言不存在的变量名时，沿用 `i18n_nt_parse::Diag` / `TplError` 报错
- 支持两种条目编译形式：
  - 纯静态字符串（无 `$[var]`）：先用 `bfmt::fmt(text, ())` 处理 `\$` 转义，生成字符串字面量
  - 带变量模板（含 `$[var]`）：拆分为静态文本片段与参数下标交替拼接的 JS 箭头函数，如 `(a, b) => '你好 ' + a + '，你有 ' + b + ' 条新消息'`

## 3. 编译产物规格（开发模式 vs 生产模式）

### 3.1 开发模式（单组件按需）

- 输入：单个组件目录 `ui/<Comp>/i18n` + 源语言代码 + 目标格式（`web` | `lynx`）
- 逻辑：按源语言 `_.nt` 的键顺序分配局部下标 `0..N-1`，返回该组件各语言词条脚本内容及 `key -> index` 映射表
- 特点：不合并其他组件、不做全局分桶、不改名为 hash，方便开发期单文件热加载

### 3.2 生产模式（目录扫描按语言合并）

- 输入：根目录或组件目录列表（如 `['ui', 'src/comp']`）、源语言、输出模式、后缀配置（默认 `.js`，可配置 `''`）、目标格式（`web` | `lynx`）
- 确定性扫描与编号：
  - 扫描目录下所有含 `i18n/<src_lang>/_.nt` 的组件目录，按规范化相对路径升序排列，依次分配稳定组件桶号 `comp_id = 0, 1, 2, ...`
  - 每个组件内部按源语言词条 key 升序（或源 `.nt` 确定性顺序）分配 `key_id = 0..M-1`
  - 若目标语言缺失某词条，按 `i18n_nt_parse` 规则自动用源语言回退填充并输出诊断警告
- 分桶数组结构：每种语言生成一个单文件，外层为组件下标数组，内层为该组件词条数组

```js
// zh.<hash>.js (Web ESM format)
export default [
  // comp_id = 0 (e.g. Copy)
  ['复制', '复制成功'],
  // comp_id = 1 (e.g. Greet)
  ['提交', (a, b) => '你好 ' + a + '，你有 ' + b + ' 条新消息']
]
```

- 双端原生格式差异：
  - `web` 目标：生成标准 ESM（`export default [...]`），含变量词条直接为箭头函数，供浏览器原生 `import(url)` 执行
  - `lynx` 目标：因为 Lynx 端语言包在后台线程（BTS）通过 `fetch` 拉取解析并经 `sendMessage` 传递给主线程（MTS）刷新界面（跨线程传输需可结构化克隆，不可传函数），因此 Lynx 产物为纯 JSON 数组；带占位符词条编码为紧凑数组片段（如 `['你好 ', 0, '，你有 ', 1, ' 条新消息']`，数字代表参数下标），由 `@webc.site/lynx` 在主线程用极简循环拼接求值
- 内容 Hash 与后缀控制：
  - 基于最终生成的字节流计算内容 hash（可使用 `blake3` 或 `sha3` 输出 url-safe base64 / hex 短摘要）
  - 文件名格式：`<hash><suffix>`（例如默认 `suffix = '.js'` 生成 `a9F3k2...js`，若配置 `suffix = ''` 则为纯无后缀 `a9F3k2...`）
- 同时产出两份元数据给前端构建链路消费：
  - 编译映射表（供 `@webc.site/compile` 消费）：`{ [comp_rel_path]: { id: comp_id, keys: { copy: 0, done: 1 } } }`
  - 语言索引映射（注入 `@webc.site/i18n` 入口）：`{ [lang_code]: '<hash><suffix>' }`（本地模式为相对/基路径，S3 模式为返回的公网 URL）

## 4. `@i18n.site/s3up` 上传对接缺口与改造点

核查 `/Users/z/i18n/rs/s3up/src/uploadConf.js`（第 72-82 行）发现现状：

- `uploadConf.js` 目前固定用 `key = sha3b64(buf_norm)` 作为对象存储路径，未拼接扩展名（仅有 `mimeByExt(ext)` 用于设置 `Content-Type` 请求头）
- 因此需要在 `s3up` 中新增可选的后缀/key 定制支持：
  - 调用 `up(buf, ext, suffix = '')` 时，当 `suffix` 为 `.js`（默认）则上传对象 key 为 `key + '.js'`，并返回 `prefix + key + '.js'`；当用户配置 `suffix = ''` 时保持原无后缀 key，同时仍根据实际内容语义设置正确的 `Content-Type`（例如 `application/javascript` 或 `application/json`）
  - 保留 `urlExist(pub_url)` 去重秒传逻辑，避免同一内容重复上传

## 5. 无 GitHub Actions 的 Docker 交叉编译与 npm 发布闭环

核查 `/Users/z/i18n/rs/rs.action` 现状：

- `rs.action/src/docker/targetList.js` 已完整支持本机 + 远程主机 + Docker 容器交叉编译（含 `zigbuild` 编译 Linux/macOS，`xwin` 编译 `x86_64-pc-windows-msvc`，`xwin_clang` 编译 `aarch64-pc-windows-msvc`）
- `rs.action/src/run/pkg.js` + `src/npm/make.js` 已具备完整的平台子包 + 主包 `optionalDependencies` 生成逻辑，但仅服务于二进制 CLI（`.tzst`）
- `rs.action/src/run/napi.js` 目前只做到了编译并拷贝 `<binary_name>.<suffix>.node` 到 `out_dir`，尚未生成 npm 子包和触发发布

需要在 `rs.action` 中补齐 napi 的 npm 打包发布闭环：

- 在 `rs.action/src/run/napi.js`（或新增 `src/npm/napiMake.js`）中复用 `NAPI_SUFFIX_MAP` 与 `npm/make.js` 的跨平台子包生成模式：
  - 为每个编译目标生成独立平台子包（`<scope>/<name>-<suffix>`），内含对应的 `.node` 文件、限制 `os` 与 `cpu` 字段的 `package.json`（及 `libc` 如 `gnu`/`musl`）
  - 生成主包（`<scope>/<name>`），包含 `napi-rs` 胶水加载脚本 `index.js`、`index.d.ts` 及全部平台子包的 `optionalDependencies`
- 在 `/Users/z/i18n/i18n.site` 提供一键发布脚本（参考 `dist.napi.js` + `dist_npm`），完成 Docker 交叉编译后依次对各平台子包与主包执行 `npm publish`（支持 `--dry-run`），全程脱离 GitHub Actions 本地/自建集群可控完成

## 6. napi 接口草案（Rust -> JS）

```ts
export interface CompileOpt {
  // Component directories or root dirs to scan
  dirLi: string[]
  // Fallback source language code, e.g. 'zh'
  fromLang: string
  // Target format: 'web' | 'lynx'
  target: 'web' | 'lynx'
  // Output mode: 'dev' | 'prod'
  mode: 'dev' | 'prod'
  // Hash filename suffix in prod mode, defaults to '.js' (can be '')
  suffix?: string
}

export interface LangAsset {
  lang: string
  // Hash + suffix in prod mode, e.g. 'k9xP2m.js' or 'k9xP2m'
  filename: string
  code: string
}

export interface CompileResult {
  // Component bucket map for @webc.site/compile
  manifest: Record<string, { id: number; keys: Record<string, number> }>
  // Per-language generated assets
  assetLi: LangAsset[]
  diagLi: string[]
}

export function compileNt(opt: CompileOpt): CompileResult
```
