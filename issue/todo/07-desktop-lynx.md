# 阶段 7：Lynx 桌面端专项规划（macOS / Windows / Linux）

本阶段专门规划桌面端的运行宿主架构、平台能力抽象、样式交互适配及三平台打包分发方案，统一使用 Lynxtron 作为 macOS / Windows / Linux 桌面宿主，明确上游进展边界并保证桌面与移动端/Web 共用同一份组件源码。

## 1. 桌面端上游现状与三平台统一 Lynxtron 策略

核实 `lynx-family/lynxtron` 源码（`.github/workflows/ci.yml`、`.github/actions/linux-lynxtron-build/action.yml`、`src/packages/lynxtron/runtime-artifacts.cjs`、`src/shell/api/native_window_linux.cc`）及 npm 仓库发布版本（`@lynx-js/lynxtron@0.0.31`、`@lynx-js/lynxtron-builder@0.0.31`）确认：

- macOS（`arm64` / `x64` / `--universal`）：官方一等支持
  - 渲染引擎为 Lynx Clay，提供预编译 `@lynx-js/lynxtron-runtime-darwin-{arm64,x64}`、`libLynx.dylib` 与 `LynxExplorer`
- Windows（`x64`，及持续跟进 `arm64`）：官方一等支持
  - 渲染引擎为 Lynx Clay，提供预编译 `@lynx-js/lynxtron-runtime-win32-x64`、`lynx.dll` + `lynx.dll.lib` 与 `LynxExplorer`
- Linux（`x64`，`arm64` 跟进上游编译发布）：统一纳入 Lynxtron 方案
  - 核实结果：Lynxtron CI 已包含 `linux-lynxtron-build`（Ubuntu 22.04 + Chromium Linux sysroot，`gn.py --linux-cpu` 支持 `x64`/`arm64`），`RUNTIME_PLATFORMS` 已包含 `['linux', 'x64']`，`@lynx-js/lynxtron-runtime-linux-x64@0.0.31` 已在 npm 公开发布，且 `@lynx-js/lynxtron-builder` 已支持 `--linux AppImage deb`
  - 当前上游边界（需在开发中跟踪 `src/shell/api/native_window_linux.cc`）：该文件目前仍为 `NativeWindowLinux` 占位实现，构造函数包含 `NOTREACHED() << "Linux native window is not implemented. Use NativeWindowWindowless with windowless mode instead."`；即 Linux 端的运行时二进制、`windowless` 模式和 `lynxtron-builder --linux` 打包管线已打通，但完整桌面 GUI 窗口能力仍在等待上游补齐 GTK/X11/Wayland `NativeWindowLinux` 实现（以及 `linux-arm64` npm 运行时发布）
  - 统一架构收益：不再在仓库维护另一套轻量 WebView 桌面宿主模板，`desktop/lynxtron/` 作为三平台唯一桌面宿主模板复用同一份 `dist/lynx/main.lynx.bundle` 与 `desktop/lynxtron/main.js`；若业务需要极简浏览器预览或 PWA，可直接使用 `web` 环境产出的 `dist/web/`

## 2. 三平台统一的 Lynx 桌面接入方案

### 方案 A：Lynxtron 独立桌面宿主（默认推荐）

将 Lynxtron 理解为“把 Electron 的 Chromium 渲染层替换为 Lynx + Clay”的桌面框架，适合构建完整桌面应用：

- 主进程架构（Node.js + Electron 风格 API）：
  - 使用 `app`、`LynxWindow`、`Menu`、`Tray`、`Notification`、`dialog`、`shell`、`screen`、`clipboard` 管理窗口与原生桌面能力
  - 通过 `win.loadFile(path.join(import.meta.dirname, 'main.lynx.bundle'))`（生产）或 `win.loadURL(dev_bundle_url)`（开发）加载渲染层
- 双向通信契约（`NativeModules` <-> `LynxWindow`）：
  - UI 请求主进程并等待结果：`NativeModules.bridge.call(...)` 对应主进程 `-lynx-invoke` 事件
  - UI 单向通知主进程：`NativeModules.bridge.send(...)` 对应主进程 `-lynx-message` 事件
  - 通过 `NativeModules.nodejs.exposed` 暴露安全的受控桌面能力接口
- 原生扩展与打包发布：
  - 若主进程依赖 C++/Rust `.node` 原生插件（包括未来桌面离线运行 `@i18n.site/sdk` 等），使用 `@lynx-js/lynxtron-rebuild` 针对 Lynxtron Node ABI 重编
  - 打包使用 `@lynx-js/lynxtron-builder`（继续沿用标准 `electron-builder.yml`，自动替换为对应版本的 Lynxtron 运行时）：
    - macOS 输出 `.dmg`（支持 `arm64`、`x64` 与 `--universal` 通用包）
    - Windows 输出 NSIS 安装包（`*-Setup.exe`）
    - Linux 输出 `.AppImage` / `.deb`（基于 `@lynx-js/lynxtron-runtime-linux-x64`）

### 方案 B：既有 C++/Rust 桌面程序嵌入原生 LynxSDK

适合已有原生客户端、仅将部分面板或页面替换成 `webc` 组件的场景：

- CMake 集成：
  - macOS：链接 `libLynx.dylib`（配置 `@executable_path/../Frameworks` rpath），拷贝 `bundles/` 与 `data/` 到 App Bundle `Resources/`
  - Windows：链接 `lynx.dll.lib`，拷贝 `lynx.dll`、`data/`、`lynx_core.js` 到可执行文件同级目录
- 宿主服务初始化：
  - 通过 `LynxEnv::GetInstance()` 初始化环境与 DevTool 开关
  - 向 `LynxServiceCenter` 注册 `LynxHttpService` 实现，保证组件运行时在后台线程（BTS）调用 `fetch()` 拉取生产/开发语言包能够正常工作
- 原生能力导出：
  - 使用 `@lynx-js/weak-node-api` 头文件与 `LYNX_REGISTER_NATIVE_MODULE` 注册桌面原生模块至 `NativeModules`

## 3. 桌面端能力抽象与组件无感知设计

为保证 `ui/<Comp>/` 组件源码既能跑在浏览器、移动端，也能跑在 Lynx 桌面端（Windows/macOS/Linux），禁止组件直接依赖仅存在于单一平台的全局对象（例如直接写死 `navigator.clipboard`）：

- 平台能力适配器（抽离为轻量子模块或在 `@webc.site/web` / `@webc.site/lynx` 提供统一薄封装）：
  - 剪贴板写入（如 `ui/Copy`）：Web 端调用 `navigator.clipboard.writeText`，Lynxtron 桌面端桥接至主进程 `clipboard.writeText`（或调用宿主注册的 `NativeModules`），移动端桥接至原生剪贴板模块
  - 链接跳转与文件选择：统一通过平台适配器派发至 `window.open` / Lynxtron `shell.openExternal` / 移动端路由
- 桌面端交互与样式适配：
  - 指针悬停态：Lynx 端自 3.7 起在 macOS/Windows 的 Clay 渲染器原生支持 `:hover`（Web 同样支持，但移动端经典渲染器不支持），组件 `_.styl` 仅将 `:hover` 作为视觉增强，核心反馈同时兼容 `:active` 或状态 class
  - 窗口尺寸与快捷键：支持根据宿主窗口尺寸变化更新响应式样式变量，并在桌面宿主侧透传常见键盘快捷键事件至主线程

## 4. 无 GitHub Actions 的多平台桌面打包调度

由于 `@lynx-js/lynxtron-builder` 打包签名及 Linux AppImage/deb 封装强依赖目标操作系统环境，继续沿用 `/Users/z/i18n/rs/rs.action` 的“本机 + SSH 远程构建机”思路（不用 GitHub Actions）：

- 公共前端构建产物复用：先在任意一台主机通过 `webc build` 生成 `main.lynx.bundle` 与 `dist/i18n/`
- 按目标 OS 分发封包（共用同一份 `desktop/lynxtron/`）：
  - macOS 构建机：运行 `lynxtron-builder --mac --universal --publish never` 产出 `.dmg`
  - Windows 构建机：运行 `lynxtron-builder --win --publish never` 产出 `*-Setup.exe`
  - Linux 构建机：运行 `lynxtron-builder --linux AppImage deb --publish never` 产出 `.AppImage` / `.deb`

## 5. 目录规划与脚手架模板（`desktop/`）

```text
desktop/                  # 三平台统一的 Lynxtron 桌面宿主模板
└── lynxtron/             # macOS / Windows / Linux 共用 Lynxtron 宿主模板
    ├── package.json
    ├── electron-builder.yml
    └── main.js           # Node 主进程入口（LynxWindow + bridge）
```

## 6. 验收标准

- macOS 与 Windows 上通过 Lynxtron 调试壳成功加载 `ui/Copy/demo` 编译出的 `main.lynx.bundle`，点击复制按钮成功写入系统剪贴板并完成语言包无刷新切换
- 通过 `lynxtron-builder` 在三平台分别打出一个对应安装包（macOS `.dmg`、Windows `.exe`、Linux `.AppImage` / `.deb`）
- Linux 端在当前阶段可通过 Lynxtron `windowless` 模式与 `agent-lynx` / 无头回归验证 `main.lynx.bundle` 行为；待上游 `native_window_linux.cc` 补齐桌面窗口实现后，直接通过 GUI 窗口运行同一套 `desktop/lynxtron/` 模板与组件源码
