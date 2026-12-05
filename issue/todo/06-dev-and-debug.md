# 阶段 6：多端开发调试与 AI 自动化调试体系

本阶段目标是在沿用旧 `webc.site` “单组件零后端链路隔离调试”优势的基础上，补齐 Web、Lynx 桌面端、Lynx 移动端以及 Linux 下的快速预览、热重载与 AI 自动化调试闭环。

## 1. 统一调试入口 `webc dev`

每个组件在 `ui/<Comp>/demo/` 下自备假数据与实时语言切换条，运行 `webc dev [Comp]` 时仅加载当前组件的最小编译图：

- 支持的参数选项：
  - `--web`（默认开启）：启动 Rsbuild Web dev server 与原生 HMR
  - `--lynx`：同时启用 Rsbuild `lynx` 环境监听构建，输出热更新后的 `main.lynx.bundle` 并输出局域网访问地址与二维码
  - `--desktop`：联动 Lynxtron 桌面宿主（统一使用 `desktop/lynxtron/` 覆盖 macOS / Windows / Linux）
  - `--lang <code_li>`：控制顶部语言切换条预览语言，默认按需从 `/_i18n/<comp>/<lang>.js` 虚拟路由实时编译加载
  - `--port` / `--host`：指定端口与局域网绑定地址，方便真机扫码联调

## 2. 分端开发与重载工作流

### 2.1 Web 端（默认主力开发）

- Rsbuild 原生 HMR：修改组件 `_.js`、`_.styl` 或 `demo/` 时浏览器毫秒级局部刷新
- 虚拟多语言路由：`pkg/rsbuild` 拦截 `/_i18n/<comp>/<lang>.js`，实时调用 `i18n_nt_napi` 编译对应 `.nt`；编辑 `.nt` 文件保存后通过语言热刷新广播无刷新更新界面文本
- 调试工具：标准浏览器 DevTools 与 MCP/Browser 自动化检查

### 2.2 Lynx 桌面端（macOS / Windows / Linux）

- 轻量沙盒预览（零原生工程配置）：
  - 启动 `webc dev Copy --lynx`，将终端打印的 `http://127.0.0.1:<port>/main.lynx.bundle` 填入 Lynxtron Go 或桌面版 Lynx Explorer 即可预览
- 完整桌面宿主联调（集成 `@lynx-js/lynxtron-dev-plugins`）：
  - 在 `rsbuild` 构建链中挂载 `pluginRspeedyDevReady()`（输出 `RSPEEDY_DEV_SERVER:<port>`、首次编译完成写入 `.tmp/dev-ready.rspeedy.json`）与 `pluginLynxtron({ entry, isDev: true, args: ['--inspect=9222'] })`
  - macOS 与 Windows 上首次编译完成后自动拉起 Lynxtron 桌面窗口，Node 主进程变更自动重启；Linux 上因上游 `src/shell/api/native_window_linux.cc` 尚处于 `NativeWindowWindowless` 阶段，当前以 Lynxtron `windowless` 模式（配合 `agent-lynx`）及无头测试为主，待上游补齐 Linux GUI 窗口后直接无缝启用窗口预览
- Vanilla 自动重载补丁（关键解决项）：
  - 核实 `/tmp/lynx-stack/packages/rspeedy/plugin-lynx/src/plugins/vanilla.plugin.ts`（第 110 行）确认：无 DSL 的 Direct Element PAPI 编译路径会显式删除 `CHAIN_ID.PLUGIN.HMR`
  - 因此 `pkg/rsbuild` 在 dev 模式下额外启动一个极轻量的 WebSocket（或 SSE）文件编译通知通道：每次 `lynx` 环境完成增量重编，立即向开发态宿主推送 `reload` 信号，由调试壳或 Lynxtron 开发中间件自动调用 `win.loadURL(bundle_url)` 重载，避免人工频繁手动刷新

### 2.3 Lynx 移动端（iOS / Android / HarmonyOS）

- 沙盒宿主准备（免本地原生编译）：
  - iOS 模拟器：官方预编译 `LynxExplorer-arm64.app` / `LynxExplorer-x86_64.app` 拖入 Xcode Simulator
  - Android：官方预编译 `LynxExplorer-noasan-release.apk` 安装到真机或模拟器
  - HarmonyOS：官方预编译 `lynx_explorer-default-unsigned.hap` 通过 `hdc install` 装入模拟器
- 联调流程：`webc dev <Comp> --lynx` 在终端输出局域网 `main.lynx.bundle` 地址及二维码 -> 手机端 Lynx Explorer 扫码或粘贴地址打开 -> 结合上述 `reload` 信号或下拉刷新实时验证改动

### 2.4 Linux 端开发调试

- UI 与样式调试：Linux 下日常 UI 开发默认使用 `webc dev <Comp>`（Web 原生环境 + 浏览器 DevTools）快速预览和热更新
- LynxTron 与双线程联调：通过 `@lynx-js/lynxtron-runtime-linux-x64`（`windowless` 模式）+ `agent-lynx` 与无头 `node:vm` 测试验证 Lynx Element PAPI 和跨线程语言包逻辑，随上游 `native_window_linux.cc` 完成度提升直接切入 GUI 窗口联调

## 3. 多端调试工具栈与 AI 自动化调试

为保持旧框架“AI 可全自动写完组件并自己打开环境验收”的特性，除 Web 浏览器外，Lynx 端接入官方命令行与图形调试工具：

- AI 与 CLI 自动化调试（`agent-lynx`）：
  - 开发态 Lynxtron 与开启调试开关的 Lynx Explorer 均支持 `agent-lynx` CLI
  - 常用闭环命令：
    - `npx --yes agent-lynx list-clients`（发现当前连接的桌面/移动客户端）
    - `npx --yes agent-lynx snapshot`（导出当前渲染节点树结构供程序断言）
    - `npx --yes agent-lynx get-console`（抓取主线程与后台线程日志与报错堆栈）
    - `npx --yes agent-lynx screenshot --annotate -o page.jpeg`（带标注截图，供 AI 视觉检查排版与文本渲染）
  - 后续在 `skill/` 中补充针对 `agent-lynx`（及官方 `lynx-devtool` skill）的组件验收流程，与 Web 端调试流程对齐
- 图形化 UI 调试（Lynx DevTool Desktop App）：
  - 从 `lynx-family/lynx-devtool` 获取桌面调试器；在 Lynx Explorer 的 Switch 页开启 Lynx Debug 与 Lynx DevTool 开关后通过 USB 或本地会话连接，查看 Element 节点树、Computed CSS、SourceMap 源码映射与性能 Trace
- 桌面主进程调试（Chrome DevTools）：
  - Lynxtron 开发进程固定以 `--inspect=9222` 启动，在 Chrome 打开 `chrome://inspect` 连接 `localhost:9222` 即可断点调试 Node.js 主进程、窗口事件与原生桥梁

## 4. 跨平台无头自动化回归测试（`node:vm` / Bun test）

参考 `/tmp/lynx-stack/packages/lynx/lynx-runtime/skills/lynx-runtime/SKILL.md` 的 `node:vm` 测试方案，在所有平台（含无图形界面 CI 与 Linux）建立毫秒级回归测试：

- MTS 桩环境：注入 `__CreatePage`、`__CreateView`、`__CreateText`、`__CreateRawText`、`__AppendElement`、`__InsertElementBefore`、`__RemoveElement`、`__SetClasses`、`__SetAttribute`、`__AddEvent`、`__FlushElementTree` 以及 `lynx.getEngine()` / `lynx.getJSContext()` / `lynx.getNative()` 内存桩
- BTS 桩环境：注入 `lynx.getApp()`、`getCoreContext()`、`GlobalEventEmitter` 与模拟 `fetch()`
- 覆盖断言：
  - 每个组件挂载是否准确生成预期的节点树、根命名空间 class 与文字 `<text>/<raw-text>` 包装
  - 点击/交互事件触发回调并正确驱动节点更新与 `flushElementTree()`
  - 调用 `langSet('en')` 后 BTS 拉取 JSON 语言包经 `sendMessage` 推送给 MTS，全树文本即时更新且无需整页重建
  - 调用组件返回的 `unmount` 后，事件监听与语言订阅彻底清空，二次触发语言切换不再操作已卸载节点

## 5. 验收标准

- 执行 `webc dev Copy` 时，修改 `ui/Copy/_.js`、`_.styl`、`i18n/zh/_.nt` 在 Web 端均可在不手动刷新的情况下即时更新页面
- 执行 `webc dev Copy --lynx --desktop`（macOS / Windows GUI 窗口；Linux 待上游 `native_window_linux.cc` 落地，现阶段通过 `windowless` 模式）时，自动拉起 Lynxtron 宿主加载 `main.lynx.bundle`，并通过 `agent-lynx snapshot` 与 `screenshot` 成功获取组件节点树与截图
- 无头 `bun test` 在无 GUI 环境下稳定通过 `@webc.site/web`、`@webc.site/lynx`、`@webc.site/compile` 与跨线程语言切换全套测试
