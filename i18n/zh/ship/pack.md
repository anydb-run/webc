# 组件两步分发与在线导入

独立组件库采用两步构建，同时满足「下载源码按需修改」和「在线地址直接导入」两种分发场景。

## 第一步：`webc dl` 可下载源码包

```sh
webc dl
```

输出目录默认 `dist/dl`，产物为零 npm 依赖、可读的原生 ESM 模块：

- `<Comp>/_.js`、`<Comp>/_.css`：单个组件的脚本与样式，保留相对路径引用
- `<Comp>/i18n/<lang>.js`：组件按语言拆分的独立词条包
- `<Comp>/svg/`：组件引用的 SVG 源文件
- `_/`：跨组件共享的轻量运行时原语
- `manifest.json`：记录产物文件名与内容摘要，供第二步严格校验

发布筛选规则：

- 读取源语言 `i18n/<from>/README.md` 判断发布状态，标记为 `publish: false` 的草稿组件自动排除
- 公开组件直接或间接依赖草稿时，命令在清理输出目录前直接终止并打印完整依赖链

常用参数：`--ui-dir`（默认 `ui`）、`--from`（默认沿用站点配置或 `zh`）、`--out`（默认 `dist/dl`）、`--tran`（构建前先执行增量翻译）。

## 第二步：`webc pub` 发布与在线导入包

```sh
webc pub
```

严格按照 `dist/dl/manifest.json` 的清单与摘要读取第一步产物（缺文件、非法路径或摘要不符直接终止），输出双层包到 `dist/pub`：

- 根目录压缩单文件 `<Comp>.js`：样式已内联，适合直接通过 CDN 或 npm 在线导入
- 共享图形去重：`svg/<hash>.js` 存放被多个组件共同引用的 SVG，单组件独用图形直接内联到样式
- 词条分包：`i18n/<Comp>/<lang>.js` 按组件与语言按需加载
- `dl/` 子目录：完整保留第一步生成的未压缩可读源码包

常用参数：`--dl`（默认 `dist/dl`）、`--out`（默认 `dist/pub`）、`--name`（`package.json` 包名，默认 `@webc.site/ui`）、`--ver`（版本号，省略时读取当前 `package.json` 或回退 `0.1.0`）。

## 在线 URL 直接导入

发布到 npm 或 CDN 后，浏览器与前端应用可以直接通过地址导入：

```js
// 交互组件
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'

// 纯样式组件仅作副作用导入
import 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Load.js'
```

## 独立多语言包编译：`webc i18n`

需要单独编译或上传语言词典时使用 `webc i18n`：

```sh
# 默认输出生产包到 dist/i18n
webc i18n

# 编译组件级词典或上传至对象存储
webc i18n --mode comp
webc i18n --s3
```

支持三种模式：

- `prod`：默认，排除草稿组件，生成按语言合并的生产包
- `comp`：按组件拆分输出词典
- `dev`：输出到 `.cache/i18n`，允许包含草稿组件但禁止上传

配合 `--suffix` 可控制是否保留 `.js` 扩展名（传空串输出裸哈希名），配合 `--include-demo` 可包含演示词条。全部命令行选项详见[命令行文档](../../../pkg/cli/i18n/zh/README.md)。
