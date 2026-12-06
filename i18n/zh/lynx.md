# Lynx 跨端调试与桌面构建指南

本仓库采用无 React 的 Lynx Direct Element PAPI 与双线程（MTS / BTS）方案，使同一份 `ui/<Comp>/_.js` 同时产出 Web 与 `main.lynx.bundle`。

## 1. Web / Lynx 双端运行原理

- 渲染原语映射（见 [pkg/lynx/](../../pkg/lynx/)）：
  - `$div` / `$b` / `$span` / `$a` -> `__CreateView`
  - `$img` -> `__CreateImage`；`$scroll` -> `__CreateScrollView`
  - `$txt(el, str)` 在 `WeakMap` 中维护内部 `__CreateText` + `__CreateRawText` 节点并合并微任务 `__FlushElementTree`
  - `$on(el, evt, fn)` 基于 `WeakMap` 多路复用 `__AddEvent`，避免同事件覆盖历史回调
- 样式边界（`_.styl`）：
  - 优先使用基础 class 选择器（`.Root`、`.Root > .Child`、`.Root.Active`）
  - 禁止将 Lynx 激活/状态类（如 `.Pop.A`、`.Open`、`.Hide`）与 Web 专属伪类（`:hover`、`:focus-within`）合并在同一逗号选择器分组内，避免 Lynx 模板编码器丢弃整组规则
  - 核心交互与布局不依赖标签名选择器、`:has()`、`::backdrop`、`::-webkit-scrollbar` 等 Web 专属特性

## 2. 开发调试与热重载桥接

- 启动单组件 Web + Lynx 双端调试：

```sh
bun dev Copy --lynx
```

- 终端会输出本机与局域网（LAN）bundle 地址，供真机 Lynx Explorer 扫码或输入预览：
  - `http://127.0.0.1:3001/main.lynx.bundle`
  - `http://<LAN_IP>:3001/main.lynx.bundle`
- 自动重载通道 `/_webc_reload`：
  - [lynxReload.js](../../pkg/rsbuild/src/lynxReload.js) 在 Lynx 开发服务提供 SSE 端点 `/_webc_reload`
  - 增量重编无报错后广播 `data: reload`，[main.js](../../desktop/lynxtron/main.js) 在设置 `WEBC_LYNX_URL` 时自动订阅并刷新页面

## 3. 四层测试与无头回归体系

- 第 1 层（全组件 Lynx PAPI 无头运行时）：[lynx.components.test.js](../../test/lynx.components.test.js) 在禁用 `document`/`window`/`localStorage` 的环境中映射 `@webc.site/lynx`，覆盖各跨端组件的挂载、事件派发、MTS/BTS 跨线程语言切换与卸载清理。
- 第 2 层（全量 Lynx Bundle 与选择器门禁）：[lynx.components.test.js](../../test/lynx.components.test.js) 对全量组件构建 `main.lynx.bundle` 并校验编译警告，禁止 `.A`、`.Open`、`.Hide`、`.Out`、`.Done` 等功能性状态选择器被模板编码器移除。
- 第 3 层（桌面端 Lynxtron 渲染与截图）：在 `desktop/lynxtron/` 设置 `WEBC_LYNX_URL` 启动；配合 `WEBC_SHOT=<path>` 与 `WEBC_SHOT_MS` 可在首帧渲染后自动截图并退出，便于桌面真引擎视觉回归。
- 第 4 层（真机 Lynx Explorer）：使用 `bun dev <Comp> --lynx` 与 `bun run build -- --target all` 在真机端验证手势、原生滚动与系统剪贴板交互。
