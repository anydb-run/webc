# 阶段 4：Lynx 无 React 底层运行时与双端构建打通

本阶段目标是在 `pkg/lynx`（`@webc.site/lynx`）实现与 `@webc.site/web` 完全对等的 `$` 前缀节点原语，并通过 `@lynx-js/rsbuild-plugin` 的 Direct Element PAPI（Vanilla）通道在 Rsbuild 中输出原生 `.lynx.bundle`，实现同一份组件代码同时跑在 Web 与 Lynx 上。

以下接口与限制均已在 `/tmp/lynx-stack` 与 `/tmp/lynx-website` 源码与官方文档中核实确认。

## 1. 无 React 的 Rsbuild `.lynx.bundle` 构建机制

核实 `/tmp/lynx-stack/packages/rspeedy/plugin-lynx`（即 `@lynx-js/rsbuild-plugin`）确认：

- 无需依赖 `@lynx-js/react` 或 `@lynx-js/react-rsbuild-plugin`：注册 `pluginLynx()` 后，当环境入口未被 DSL 认领时，内置的 `pluginVanilla`（`plugins/vanilla.plugin.ts`）会自动接管 `lynx` 环境构建，使用 `dsl: 'react_nodiff'`（仅表示引擎 Element PAPI 二进制编码格式，不带 React 运行时）输出 `[name].lynx.bundle`
- 双线程编译期宏：同一个入口同时被编译为两个独立图层（`vanilla:main-thread` 与 `vanilla:background`），SWC 自动根据 `__MAIN_THREAD__` 和 `__BACKGROUND__` 宏裁剪掉非本线程分支及导入

```js
import { defineConfig } from '@rsbuild/core'
import { pluginLynx } from '@lynx-js/rsbuild-plugin'

export default defineConfig({
  source: { entry: { main: './src/index.js' } },
  environments: {
    web: {},
    lynx: {
      performance: {
        chunkSplit: { strategy: 'all-in-one' }
      }
    }
  },
  plugins: [pluginLynx()]
})
```

- 核实确认的 Vanilla 模式强约束（`vanilla.plugin.ts` 第 110 行、第 330-337 行）：
  - 每个线程入口必须产出单一自包含 JS 文件：不允许拆 async chunk 的动态 `import()`（因此必须设置 `chunkSplit.strategy: 'all-in-one'`，并禁止使用 `import('./rel')` 让打包器拆包）
  - 样式必须从主线程入口（`__MAIN_THREAD__` 分支）导入，使后台线程通过 `sideEffects` 裁剪掉 CSS 依赖
  - Vanilla 编译路径默认移除 `CHAIN_ID.PLUGIN.HMR`，因此 Lynx 开发调试需通过重编后宿主页面重载触发

## 2. 双线程架构与 `@lynx-js/lynx-runtime` 桥接

直接复用 Lynx 官方提供的无 DSL 双线程底层原语包 `@lynx-js/lynx-runtime`（`/tmp/lynx-stack/packages/lynx/lynx-runtime`）：

- 主线程（MTS，运行在 PrimJS，拥有 Element PAPI）：导入 `@lynx-js/lynx-runtime/mts`
  - 使用 `onRenderPage`、`onUpdateData`、`onReload`、`onDestroy` 管理页面挂载与卸载生命周期
  - 每次 DOM 树增量更新后调用 `flushElementTree(options)`（底层调用 `__FlushElementTree` 提交渲染管线）
  - 通过 `sendMessage` / `onMessage` 与后台线程通信
- 后台线程（BTS，支持 `fetch` 与异步定时任务）：导入 `@lynx-js/lynx-runtime/bts`
  - 启动时同步调用 `const page = bindPage()` 获取绑定当前页面的 `BTSPageRuntime` 句柄
  - 通过 `page.setEventHandler((handler_name, data, component_id) => ...)` 接收主线程发来的交互事件，或直接配合 MTS 事件回调与 `sendMessage` / `onMessage` 协同

## 3. `$` 前缀原语到 Lynx Element PAPI 的精确映射

核实 `/tmp/lynx-website/docs/en/api/engine/element-api/` 与 `/tmp/lynx-stack/packages/react/runtime/src/snapshot/snapshot/definition.ts`（第 178-196 行），内置元素不可调用 `__CreateElement`，必须分发至各自专属 Create PAPI，且节点句柄为轻量 FFI 引用而非普通 JS 对象，因此 `@webc.site/lynx` 对内实现以下映射：

- 页面与容器创建（`parent_id` 默认取当前根 `__page_id`）：
  - 根挂载入口：`__CreatePage('0', 0, {})`（`page_id` 由 `__GetElementUniqueID(page)` 获取）
  - `$div(cls)` / `$b(cls)` / `$span(cls)` / `$a(cls)` -> `__CreateView(page_id)`，若传 `cls` 则调 `__SetClasses(el, cls)`
  - `$scroll(cls)` -> `__CreateScrollView(page_id)`
  - `$img(cls)` -> `__CreateImage(page_id)`
  - `$new(tag, cls)` -> 内置标签走 `view` / `text` / `image` / `scroll-view` 专属 PAPI，其余如 `'input'` 调用 `__CreateElement(tag, page_id, {})`
- 文本节点规则与 `$txt(el, text)`：
  - Lynx 中文本内容不能直接挂在普通 `view` 上，必须由 `__CreateText(page_id)` 承载 `__CreateRawText(text)`
  - `@webc.site/lynx` 通过 `WeakMap` 维护容器节点与内部文字节点（`text` + `raw_text`）的引用关系：首次调用 `$txt(el, text)` 时自动创建并挂载 `__CreateText` + `__CreateRawText`（或更新既有 `raw_text` 内容 / 替换重建）并标记脏状态，避免业务组件区分 `<div>` 和 `<text>`
- 类名、属性与内联样式：
  - `$cls(el, cls)` -> `__SetClasses(el, cls)`（注意 `__SetClasses` 与 Web `className` 同为覆盖语义；追加单个 class 用 `__AddClass`）
  - `$attr(el, key, val)` -> `__SetAttribute(el, key, val)`
  - `$style(el, obj)` -> `__SetInlineStyles(el, obj)`（或增量 `__AddInlineStyle(el, key, val)`）
- 树操作与批量刷新：
  - `$add(parent, ...child_li)` -> 循环调用 `__AppendElement(parent, child)` 并调度微任务合并 `flushElementTree()`（首屏 `onRenderPage` 回调返回时宿主隐式 flush，异步更新统一由微任务合批触发一次 `flushElementTree()`，避免高频调用导致反复排版）
  - `$ins(parent, child, ref)` -> `__InsertElementBefore(parent, child, ref)` + 调度 flush
  - `$rm(parent, child)` -> `__RemoveElement(parent, child)` + 调度 flush
- 事件绑定 `$on(el, evt, fn)`：
  - 核实 `__AddEvent.mdx` 第 26 行限制：Lynx SDK 对同一个节点的相同 `(type, name)` 只保留最后一次注册的监听器，重复调用会覆盖前一个
  - 因此 `@webc.site/lynx` 在 JS 层使用 `WeakMap<Element, Map<string, Set<Function>>>` 维护每个节点每个事件的回调集合：首次监听某个事件时调用 `__AddEvent(el, 'bindEvent', lynx_evt, handler_token)`（例如 `'tap'` 对应 `'tap'`），并在派发器中按注册顺序执行集合内所有 `fn`，返回精确移除单个 `fn` 的退订闭包（集合清空时再传 `undefined` 解绑底层事件）

## 4. 跨线程语言包加载与无刷新切换

核实 `/tmp/lynx-website/docs/en/api/lynx-api/global/fetch.mdx` 确认 `fetch` 运行于后台线程（BTS），结合 vanilla 模式不能拆 async chunk 的限制，Lynx 端按如下路径实现动态语言包加载：

1. 入口初始化：
   - MTS 挂载组件树并注册 `@webc.site/i18n` 语言监听；初始化期使用编译注入的首屏默认语言或本地缓存快照，保障首屏零等待同步渲染
   - BTS 通过 `bindPage()` 初始化，挂载语言拉取服务
2. 运行期按需加载与实时切换语言：
   - 当开发者切换语言调用 `langSet(code)`（或开发模式组件首次挂载缺少词条）：
   - MTS（或直接在 BTS）通过 `sendMessage('i18n:load', { lang, url_or_comp })` 请求 BTS 加载语言包
   - BTS 使用标准 `fetch(url)`（或针对带 runtime wrapper 的包使用 `lynx.requireModuleAsync`）拉取编译产物（阶段 1 产出的纯 JSON 数组：开发期为单组件数组，生产期为全量分桶二维数组 `[comp0_li, comp1_li, ...]`），做内存 `Map` 缓存去重
   - BTS 解析后通过 `page.sendMessage('i18n:data', { lang, comp_id, data })` 推送回 MTS
   - MTS 收到后更新本地语言缓存并触发 `onLang` 回调，所有在屏组件立即调用 `$txt` 修改节点文本并在当前微任务末尾执行一次 `flushElementTree()` 完成无刷新重绘

## 5. Stylus 与 CSS 跨端兼容规范

核实 `/tmp/lynx-website/docs/en/api/css/selectors.mdx` 确认：

- 通用支持范围（放心使用）：`.class`、多 class `.a.b`、`#id`、后代选择 ` `、子代 `>`、兄弟 `~`/`+`、`:active`、`:not()`、`:root`
- 需规避或由 `pkg/rsbuild` lint 提示的差异项：
  - 页面根选择器在 Lynx 为 `page` 而非 `body`
  - 默认不支持 `!important`（需 `engineVersion >= '3.9'` 才开启）
  - `:hover` 仅在 Clay 3.7+ 桌面端及 Web 有效，移动端经典渲染器不支持，交互反馈应主要依赖 `:active` 或 JS 切换状态 class
  - Lynx 布局默认基于 Flexbox（`display: flex` 方向与 Web 默认 `block` 不同），组件 `_.styl` 应显式声明 `display: flex` 与 `flex-direction`，保证 Web 与 Lynx 排版行为严格一致

## 6. 验证与调试工作流

- 编译链路验证：在 Rsbuild 中同时启用 `web` 与 `lynx` 两个环境构建 `ui/Copy/demo`，确保 `web` 输出原生极简静态资源、`lynx` 输出有效 `main.lynx.bundle`（不引入 React 运行时）
- 逻辑与生命周期回归测试：参考 `@lynx-js/lynx-runtime` 的 `node:vm` 测试方案，在 Bun 测试中模拟 Element PAPI 桩函数（`__CreatePage`、`__CreateView`、`__CreateText`、`__CreateRawText`、`__AppendElement`、`__SetClasses`、`__AddEvent`、`__FlushElementTree`）与 MTS/BTS `ContextProxy`，验证组件挂载、事件触发、跨线程语言切换无刷新重绘、以及 `unmount` 后无内存泄漏
- 端侧真机/预览验证：使用 Lynx Explorer 扫码加载 Rsbuild 产出的 `.lynx.bundle` 验证真实渲染与交互手感
- 延伸文档：多端调试工具链（`agent-lynx` / Lynx DevTool / 自动重载桥）见 [06-dev-and-debug.md](file:///Users/z/rs/any/webc/issue/todo/06-dev-and-debug.md)，macOS / Windows / Linux 桌面端宿主与打包见 [07-desktop-lynx.md](file:///Users/z/rs/any/webc/issue/todo/07-desktop-lynx.md)
