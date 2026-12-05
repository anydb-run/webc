# Lynx 跨端调试与桌面构建指南

本仓库采用无 React 的 Lynx Direct Element PAPI + 双线程（MTS / BTS）方案，保证同一份 `ui/<Comp>/_.js` 同时产出 Web 与 `main.lynx.bundle`。

## 1. Web / Lynx 双端运行原理

- 渲染原语映射（`pkg/lynx`）：
  - `$div` / `$b` / `$span` / `$a` -> `__CreateView`
  - `$img` -> `__CreateImage`；`$scroll` -> `__CreateScrollView`
  - `$txt(el, str)` 在 `WeakMap` 中维护内部 `__CreateText` + `__CreateRawText` 节点并合并微任务 `__FlushElementTree`
  - `$on(el, evt, fn)` 基于 `WeakMap` 多路复用 `__AddEvent`，避免同一事件覆盖历史回调
- 样式边界（`_.styl`）：
  - 优先使用基础 class 选择器（`.Root`、`.Root > .Child`、`.Root.Active`）
  - 避免依赖标签名选择器、Web 专属伪类/伪元素（如 `:has()`、`::backdrop`、`::-webkit-scrollbar`）或强依赖 `user-select` / `backdrop-filter` 才能表达的核心状态

## 2. 开发调试与热重载桥接

- 启动单组件 Web + Lynx 双端调试：`bun dev Copy --lynx`
- 终端会通过 `@3-/log/GREEN.js` 输出本机地址与局域网（LAN）地址，例如：
  - `http://127.0.0.1:3001/main.lynx.bundle`
  - `http://<LAN_IP>:3001/main.lynx.bundle`（供真机 Lynx Explorer 输入预览）
- 自动重载通道 `/_webc_reload`：
  - 由于 `@lynx-js/rsbuild-plugin` 的 Vanilla 编译路径移除了 Webpack HMR 插件，[lynxReload.js](file:///Users/z/rs/any/webc/pkg/rsbuild/src/lynxReload.js) 在 `lynx` dev server 提供 SSE 端点 `/_webc_reload`
  - 增量重编无报错完成后广播 `data: reload`，[main.js](file:///Users/z/rs/any/webc/desktop/lynxtron/main.js) 在设置 `WEBC_LYNX_URL` 时自动订阅该通道并调用 `win.loadURL` 刷新界面

## 3. 桌面端 Lynxtron 与自动化调试

- 启动调试版桌面宿主（macOS / Windows；Linux 当前为 `windowless` 验证模式，跟踪上游 `native_window_linux.cc`）：
  - 设置环境变量 `WEBC_LYNX_URL=http://127.0.0.1:3001/main.lynx.bundle` 后在 `desktop/lynxtron/` 启动 Lynxtron
- 无头回归与双端构建校验：
  - `bun test` 已内建 [runtime.lynx.test.js](file:///Users/z/rs/any/webc/test/runtime.lynx.test.js)（无头 MTS/BTS 跨线程语言切换回归）与 `build --target all`（验证 Web 原生资源与 PrimJS 字节码 `.lynx.bundle` 生成）
  - 可用 `npx --yes agent-lynx snapshot` / `screenshot` 配合调试客户端自动化检查节点树与界面截图
