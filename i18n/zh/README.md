# webc

跨 Web 与 Lynx 的无框架函数式组件体系与构建工具链。

每个组件以独立目录存放源码、样式、多语言词条与预览入口；构建阶段支持输出零 npm 依赖、可直接下载修改或在线 URL `import` 的原生 ESM 产物。

基于 [oxc-parser](https://www.npmjs.com/package/oxc-parser) 在编译期重写 `$i18n` 调用为按位置下标读取的语言包访问，语言切换时原地刷新界面文字而无需重载页面。

开发期按组件按需加载词条并支持热更新；独立发布包按组件按需加载对应语言；整站构建则按语言合并为内容哈希文件，可选上传至对象存储或写入本地目录。

## 开发指南

- [组件开发流程](./dev.md)：四层复用架构、脚手架创建、逻辑编写与验收流程
- [样式与无缝设计规范](./styl.md)：`Lg`/`Bg`/`Btn` 基础体系、类名防冲突与液态玻璃规范
- [演示编写与调试指南](./demo.md)：零后端预览、热更新与浏览器验收清单
- [编译期多语言与文档规范](./i18n.md)：词条格式、`$i18n` 宏、动态数据源响应式刷新与翻译
- [Lynx 跨端调试指南](./lynx.md)：双端原语映射、CSS 自动兼容处理、SSE 热重载与桌面/真机预览

## 安装

全局安装命令行工具（需先安装 [Bun](https://bun.sh/)）：

```sh
bun i -g @webc.site/cli
```

在本仓库源码开发时，安装依赖后可通过脚本快捷运行：

```sh
bun i
bun dev
bun test
```

## 使用

创建组件、启动展示站预览、两步构建独立组件包并下载到消费项目：

```sh
# 创建新组件脚手架
webc new Alert

# 启动全组件展示站预览（浏览器访问 http://127.0.0.1:3000）
webc dev

# 启动单组件隔离调试（浏览器访问 http://127.0.0.1:3000）
webc dev Copy

# 启动 Web + Lynx 双端实时构建与调试流
webc dev Copy --lynx

# 同时拉起桌面端 Lynxtron 窗口并开启热重载
webc dev Copy --desktop

# 构建并本地预览独立静态展示站
webc site --preview

# 第一步：构建可读、零 npm 依赖的可下载组件到 dist/dl
webc dl

# 第二步：从 dist/dl 构建在线 URL 引用与 npm 发布的双层包到 dist/pub
webc pub

# 从 CDN 或本地目录零 npm 下载组件及其依赖到 src/ui（不改 package.json）
webc add Copy Toast -o src/ui

# 构建整站生产资源与内容哈希语言包
webc build --target all
```

也可直接在浏览器或前端代码中通过在线 URL 导入第二步构建产物：

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
```

## Lynx 预览与调试

运行 `webc dev <组件名> --lynx` 后，终端会同时启动 Web 开发服务与 Lynx bundle 服务：

- `http://127.0.0.1:3000` 为该组件的 Web 预览页，可直接在浏览器打开对照样式与交互。
- `http://127.0.0.1:3001/main.lynx.bundle` 为 Lynx 原生渲染引擎专用的二进制产物，普通浏览器访问会直接下载文件，需由 Lynx 容器加载预览：
  - 桌面端 Lynxtron（支持 SSE 通道 `/_webc_reload` 自动刷新，宿主入口见 [main.js](../../desktop/lynxtron/main.js)）：
    - 首次使用先安装桌面宿主依赖：`cd desktop/lynxtron && bun i @lynx-js/lynxtron`
    - 之后直接运行 `webc dev Copy --desktop`（或仓库内执行 `bun dev Copy --desktop`）自动拉起桌面窗口
    - 若 `--lynx` 服务已运行，也可手动启动并连接：`WEBC_LYNX_URL=http://127.0.0.1:3001/main.lynx.bundle desktop/lynxtron/node_modules/.bin/lynxtron desktop/lynxtron`
  - 手机或模拟器 Lynx Explorer：打开终端一同打印的局域网地址 `http://<局域网IP>:3001/main.lynx.bundle`（真机不可用 `127.0.0.1`），或将局域网地址生成二维码扫码预览。
- 构建到 `lynx` 目标时，工具链会按目标动态加载适配器，自动将 `inset` 简写展开为四边定位并剔除 Lynx 不支持的 `-webkit-*`、Web 渐进增强属性及 `:focus-within` / `::-webkit-*` 选择器，实现零警告产包，细节见 [Lynx 跨端调试指南](./lynx.md)。

## 包结构

- [@webc.site/cli](../../pkg/cli/)：命令行工具，集成脚手架、调试、翻译、两步构建、零 npm 下载与全站打包流程
- [@webc.site/compile](../../pkg/compile/)：`$i18n` 抽象语法树编译器、导入依赖扫描器与 `.nt` 语言包编译校验器
- [@webc.site/i18n](../../pkg/i18n/)：多语言状态管理、全局跨实例总线、跨标签页广播与双端运行时加载器
- [@webc.site/rsbuild](../../pkg/rsbuild/)：统一 Web 与 [Lynx](https://lynxjs.org/) 构建配置的 [Rsbuild](https://rsbuild.dev/) 插件、按目标动态加载适配器、Lynx CSS 兼容处理器与展示站中间件
- [@webc.site/web](../../pkg/web/)：基于 `classList`、原生 `<button>`、`AbortController` 与被动监听的浏览器节点原语、剪贴板与虚拟滚动条
- [@webc.site/lynx](../../pkg/lynx/)：基于 Lynx Element PAPI 的双端对齐节点原语（含双端状态类映射）与主后台双线程桥接

## 组件目录

- `ui/<模块名>/`：所有可独立引用与下载的一等模块统一平铺在 [ui/](../../ui/) 下：
  - 纯 JS 工具（小驼峰命名，如 [key](../../ui/key/)、[outTap](../../ui/outTap/)、[route](../../ui/route/)、[rx](../../ui/rx/)、[scrollHide](../../ui/scrollHide/)、[store](../../ui/store/)）：只含 `_.js` 与 `i18n/<语言>/README.md`，无 `_.styl` 与 `demo/`，可在展示站直接查看安装方式与文档
  - 基础样式（`Lg`、`Bg`、`Btn`）：`_.js` 仅导入自身 `_.styl` 与依赖的基础样式，不依赖 `@webc.site/web`
  - 交互与排版组件（大驼峰命名）：包含 `_.js`、`_.styl`、`i18n/<语言>/README.md` 与 `demo/`，导出纯函数挂载接口 `(dom, ...args) => unmount`
  - `i18n/<语言>/_.nt`：单层平铺键值词条，支持 [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) 模板插值
  - `demo/`：独立预览入口，构建独立下载包时自动忽略，纯 JS 模块不提供演示
- `site/`：组件展示站拼装层，见 [site/](../../site/)，只保留路由、`/ls` 与 `/doc` 数据拉取及页面骨架，通用交互与状态全部复用自 `ui/`

## 内置组件

### 基础样式

- [Bg](../../ui/Bg/)：无缝丝绸柔光画布背景
- [Btn](../../ui/Btn/)：液态玻璃统一按钮体系
- [Lg](../../ui/Lg/)：液态玻璃基础材质与设计令牌

### 交互组件

- [Back](../../ui/Back/)：圆形毛玻璃返回按钮
- [Box](../../ui/Box/)：模态弹出框（支持遮罩、关闭按钮与 Esc 关闭）
- [Card](../../ui/Card/)：无缝磨砂玻璃卡片与列表
- [Copy](../../ui/Copy/)：一键复制图标按钮组件（带气泡提示与自动复位）
- [I18n](../../ui/I18n/)：多语言切换按钮与虚拟滚动选择弹窗
- [Nav](../../ui/Nav/)：透明悬浮吸顶导航栏
- [Pop](../../ui/Pop/)：轻量玻璃态悬浮气泡提示组件
- [Scroll](../../ui/Scroll/)：轻量双端虚拟叠加滚动条容器
- [Search](../../ui/Search/)：全局命令面板搜索组件（支持语言切换无刷新更新）
- [Select](../../ui/Select/)：液态玻璃下拉选择器（支持动态刷新选项）
- [Tab](../../ui/Tab/)：标签页切换组件（支持无缝凹角与持久化）
- [Toast](../../ui/Toast/)：堆叠式轻量消息提示条（支持普通与错误态）

### 内容排版

- [Code](../../ui/Code/)：浅色代码展示容器与一键复制
- [H1](../../ui/H1/)：居中金属渐变标题头
- [Md](../../ui/Md/)：轻量安全 Markdown 渲染组件
- [O](../../ui/O/)：蓝圆环分区小标题

### 纯 JS 工具

- [key](../../ui/key/)：键盘输入态判断与无障碍触发
- [outTap](../../ui/outTap/)：点击元素外部监听
- [route](../../ui/route/)：轻量 History API 单页路由
- [rx](../../ui/rx/)：极简响应式值容器与派生订阅
- [scrollHide](../../ui/scrollHide/)：滚动下滑隐藏上滑显示
- [store](../../ui/store/)：本地持久化键值读写

## 测试与验证

在仓库根目录执行 `bun test` 可运行全套测试，覆盖：

- `$i18n` 编译期重写、依赖扫描与 `.nt` 校验
- Web 与 Lynx 双端无头组件运行时（含跨线程语言切换与状态类持久化）
- 全量 `ui/` 组件的 Lynx `main.lynx.bundle` 零警告打包门禁
- 两步分发构建（`dl` -> `pub` -> `add`）、CLI 流程与独立静态展示站构建

## 翻译配置

执行 `webc tran` 或在构建命令中传入 `--tran` 时，通过 [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk) 翻译 `.nt` 词条与文档。

仓库根目录 [i18n.nt](../../i18n.nt) 示例：

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir`：待扫描翻译目录通配符
- `from`：源语言代码
- `to`：目标语言代码列表，省略时翻译至工具内置全部目标语言

各子包接口说明与命令行完整参数列表详见 [CLI 文档](../../pkg/cli/i18n/zh/README.md)。
