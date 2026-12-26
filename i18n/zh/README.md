# webc

极简无框架函数式 Web 组件体系与构建工具链。

每个组件以独立目录存放源码、样式、多语言词条与预览入口；构建阶段支持输出零 npm 依赖、可直接下载修改或在线 URL `import` 的原生 ESM 产物。

基于 [oxc-parser](https://www.npmjs.com/package/oxc-parser) 在编译期改写 `$i18n` 调用，开发时按键名取词，发布时按数组下标取词，语言切换时原地刷新界面文字而无需重载页面。

开发期按组件按需加载词条并支持热更新；独立发布包与组件演示分别按组件按需懒加载对应语言包；整站主体文案按语言合并为内容哈希文件，可选上传至对象存储或写入本地目录。

## 开发指南

- [组件开发流程](./dev.md)：四层复用架构、脚手架创建、逻辑编写与验收流程
- [样式与无缝设计规范](./styl.md)：`Lg`/`Bg`/`Btn` 基础体系、类名防冲突与液态玻璃规范
- [演示编写与调试指南](./demo.md)：零后端预览、按需多语言、热更新与浏览器验收清单
- [编译期多语言与文档规范](./i18n.md)：词条格式、`$i18n` 宏、动态数据源响应式刷新与翻译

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

# 构建并本地预览独立静态展示站（HTML + Islands + 演示懒加载语言包）
webc site --preview

# 第一步：构建可读、零 npm 依赖的可下载组件到 dist/dl
webc dl

# 第二步：从 dist/dl 构建在线 URL 引用与 npm 发布的双层包到 dist/pub
webc pub

# 从 CDN 或本地目录零 npm 下载组件及其依赖到 ext/webc（不改 package.json）
webc add Copy Toast
```

也可直接在浏览器或前端代码中通过在线 URL 导入第二步构建产物（纯样式组件仅作副作用导入）：

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
import 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Load.js'
```

## 包结构

- [@webc.site/3d](../../pkg/3d/)：WGSL 着色器压缩器、Rspack 加载器与 WebGPU 校验基准工具，详见[三维工具文档](../../pkg/3d/i18n/zh/README.md)
- [@webc.site/cli](../../pkg/cli/)：命令行工具，集成脚手架、调试、翻译、两步构建、零 npm 下载与静态站打包流程
- [@webc.site/compile](../../pkg/compile/)：`$i18n` 抽象语法树编译器、导入依赖扫描器与 `.nt` 语言包编译校验器
- [@webc.site/pugc](../../pkg/pugc/)：Pug 模板编译器，生成服务端 HTML 渲染函数与浏览器端增量 DOM 模块
- [@webc.site/rsbuild](../../pkg/rsbuild/)：集成 Stylus 校验、公共引导生成器与 `$i18n` 编译转换的 [Rsbuild](https://rsbuild.dev/) 插件
- [@webc.site/site](../../pkg/site/)：基于 Pug 与 Markdown 的静态站点与演示分包引擎，详见[站点构建接口](../../pkg/site/i18n/zh/README.md)

## 组件目录

- `ui/<模块名>/`：所有可独立引用与下载的一等模块统一平铺在 [ui/](../../ui/) 下：
  - 纯 JS 工具（小驼峰命名，如 [dom](../../ui/dom/)、[key](../../ui/key/)、[lazyMount](../../ui/lazyMount/)、[link](../../ui/link/)、[router](../../ui/router/)、[rx](../../ui/rx/)、[scrollHide](../../ui/scrollHide/)、[scrollSpy](../../ui/scrollSpy/)、[store](../../ui/store/) 等）：默认只含 `_.js` 与 `i18n/<语言>/README.md`（需要交互试用的模块如 `dom` 也可附带 `demo/`），无 `_.styl`
  - 基础样式组件（`style` 类，大驼峰命名）：仅含 `_.styl` 与无任何 JS 导出的副作用入口 `_.js`（导入自身样式及依赖的基础样式），通过 `import 'https://.../Load.js'` 方式直接引用
  - 交互与排版组件（`ui` 类，大驼峰命名）：包含 `_.js`、`_.styl`、`i18n/<语言>/README.md` 与 `demo/`，导出纯函数挂载接口
  - `i18n/<语言>/_.nt`：单层平铺键值词条，支持 [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) 模板插值
  - `demo/`：独立预览入口与演示专属 `demo/i18n/<语言>/_.nt` 词条，构建 `dl`/`pub` 组件包与主站语言包时自动隔离，不打包进首页
- `site/`：组件展示站拼装层，见 [site/](../../site/)，基于 [site.nt](../../site/site.nt) 与 Pug 模板拼装全站骨架与交互岛

## 内置组件

### 基础样式

- [Badge](../../ui/Badge/)：液态玻璃徽章标签
- [Bg](../../ui/Bg/)：无缝丝绸柔光画布背景
- [Btn](../../ui/Btn/)：液态玻璃统一按钮体系
- [DocGrid](../../ui/DocGrid/)：双栏与三栏文档网格布局样式
- [Hero](../../ui/Hero/)：自适应首页首屏布局样式
- [Lg](../../ui/Lg/)：液态玻璃基础材质与设计令牌
- [Load](../../ui/Load/)：纯 CSS 环形加载动画与占位容器

### 交互组件

- [Bar](../../ui/Bar/) 延迟显示的顶部加载进度条
- [Back](../../ui/Back/)：圆形毛玻璃返回按钮
- [Box](../../ui/Box/)：模态弹出框（支持遮罩、关闭按钮与 Esc 关闭）
- [BoxMd](../../ui/BoxMd/) 在弹窗中展示多语言 Markdown 文档
- [Auth](../../ui/Auth/) 管理多账号会话，按需接入邮箱、手机、第三方登录、注册与重置密码
- [Captcha](../../ui/Captcha/) 通过回调接入点选验证码，支持内嵌、弹窗与离线演示
- [Captcha.api](../../ui/Captcha.api/) 通过二进制 HTTP 接入验证码，配套 Bun 服务端示例
- [Card](../../ui/Card/)：无缝磨砂玻璃卡片与列表
- [CmdTab](../../ui/CmdTab/)：命令行与安装源标签切换容器
- [Copy](../../ui/Copy/)：一键复制图标按钮组件（带气泡提示与自动复位）
- [Http404](../../ui/Http404/) 提供可交互的 404 页面和返回链接
- [I18n](../../ui/I18n/)：多语言切换按钮与虚拟滚动选择弹窗
- [Input](../../ui/Input/)：浮动标签液态玻璃输入框（支持 RTL 与错误态）
- [InputCode](../../ui/InputCode/) 发送验证码并按账号管理重发倒计时
- [InputPassword](../../ui/InputPassword/) 可切换显示和隐藏的密码输入框
- [Menu](../../ui/Menu/)：毛玻璃侧栏导航菜单
- [Nav](../../ui/Nav/)：透明悬浮吸顶导航栏
- [NavMenu](../../ui/NavMenu/)：响应式顶部导航栏与移动端抽屉菜单
- [LinkMenu](../../ui/LinkMenu/) 顶栏外链菜单，支持平台图标和单链接直达
- [Pop](../../ui/Pop/)：轻量玻璃态悬浮气泡提示组件
- [Scroll](../../ui/Scroll/)：轻量虚拟叠加滚动条容器
- [Search](../../ui/Search/)：全局命令面板搜索组件（支持语言切换无刷新更新）
- [DropMenu](../../ui/DropMenu/) 用三角按钮展开操作，支持键盘导航和滚动容器
- [DropChoice](../../ui/DropChoice/) 用左侧箭头标识当前选项的单选下拉菜单
- [DropGrid](../../ui/DropGrid/) 用三角按钮展开自动排布的图标菜单
- [DropBar](../../ui/DropBar/) 按行宽把放不下的图标按钮收进菜单
- [Select](../../ui/Select/)：液态玻璃下拉选择器（支持动态刷新选项）
- [Side](../../ui/Side/)：左右滑出毛玻璃抽屉面板
- [Tab](../../ui/Tab/)：标签页切换组件（支持无缝凹角、标签更新与持久化）
- [TagFilter](../../ui/TagFilter/) 按标签筛选时间线卡片
- [Timeline](../../ui/Timeline/)：年份分组博客时间线侧栏与移动端抽屉
- [Toast](../../ui/Toast/)：堆叠式轻量消息提示条（支持普通与错误态）
- [Toc](../../ui/Toc/)：跟随正文滚动高亮的悬浮目录面板

### 内容排版

- [Code](../../ui/Code/)：浅色代码展示容器与一键复制
- [H1](../../ui/H1/)：居中金属渐变标题头
- [Md](../../ui/Md/)：轻量安全 Markdown 渲染组件（含水合代码块复制按钮）
- [O](../../ui/O/)：蓝圆环分区小标题

### 三维资产

- [Logo3d](../../ui/Logo3d/)：官网首页三维标志，支持入场斜切、回弹悬停与点击重播
- [Stage3d](../../ui/Stage3d/)：三维画布与静态后备图切换容器
- [Text3d](../../ui/Text3d/)：多语言立体文字渲染
- [TextReveal](../../ui/TextReveal/)：逐字与逐词显现动画
- [Word3d](../../ui/Word3d/)：与图标同步的立体字标

### 纯 JS 工具

- [$i18n](../../ui/$i18n/) 加载语言包、切换语言和订阅词条变化，详见[多语言运行时](../../ui/$i18n/i18n/zh/README.md)。

- [dom](../../ui/dom/) 复用节点、事件和卸载函数
- [ease](../../ui/ease/)：动画进度、插值与缓动函数
- [key](../../ui/key/)：键盘输入态判断与无障碍触发
- [lazyMount](../../ui/lazyMount/)：交叉视口懒挂载高开销演示或模块
- [link](../../ui/link/)：同源链接拦截与外部链接 `_blank` 标记
- [markdown](../../ui/markdown/)：零正则状态机 Markdown 解析器与安全过滤器
- [math](../../ui/math/)：按需加载的零正则 TeX 到 MathML 编译器
- [net](../../ui/net/)：配置站点 API 前缀、传输函数与 HTTP 错误回调
- [outTap](../../ui/outTap/)：点击元素外部监听
- [router](../../ui/router/) 处理客户端路由、页面加载和视图切换
- [rx](../../ui/rx/)：极简响应式值容器与派生订阅
- [scrollHide](../../ui/scrollHide/)：滚动下滑隐藏上滑显示
- [scrollSpy](../../ui/scrollSpy/)：文档标题位置滚动监听
- [store](../../ui/store/)：本地持久化键值读写
- [textFit](../../ui/textFit/)：离屏画布测量与动态规划字号自适应
- [textSegment](../../ui/textSegment/)：按词和字素切分文本
- [wgpu](../../ui/wgpu/)：轻量 WebGPU 运行时原语与共享着色器片段

## 测试与验证

在仓库根目录执行 `bun test` 可运行全套测试，覆盖：

- `$i18n` 编译期重写、依赖扫描、`demo/` 词条边界隔离与 `.nt` 校验
- 无头组件运行时、零正则 Markdown/MathML 解析器与多语言实时切换
- 两步分发构建（`dl` -> `pub` -> `add`）、CLI 流程与独立静态展示站构建

## 翻译配置

执行 `webc tran` 或在构建命令中传入 `--tran` 时，通过 [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk) 翻译 `.nt` 词条与文档。

仓库根目录 [i18n.nt](../../i18n.nt) 示例：

```nt
-
  dir: ./**/i18n
  from: zh
-
  dir: site/doc
  from: zh
```

- `dir`：待扫描翻译目录通配符
- `from`：源语言代码
- `to`：目标语言代码列表，省略时翻译至工具内置全部目标语言

各子包接口说明与命令行完整参数列表详见 [CLI 文档](../../pkg/cli/i18n/zh/README.md)。
