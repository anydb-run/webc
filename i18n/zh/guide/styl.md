# 样式与无缝设计规范

基于 [Lg](../../../ui/Lg/) 设计令牌、[Bg](../../../ui/Bg/) 无缝画布与 [Btn](../../../ui/Btn/) 按钮体系，保持样式简洁复用、不重复手写梯度与尺寸。

## 1. 复用基础样式组件与变量令牌

- 多处复用的色彩、渐变与布局参数优先使用 `Lg` 在 `:root` 精简定义的核心变量（带兜底默认值以兼顾单组件独立预览）；仅单组件使用的局部视觉值直接写在组件 `_.styl` 内：
  - 色彩层级：`var(--c-ink, #111)`、`var(--c-txt, #333)`、`var(--c-sub, #666)`、`var(--c-meta, #86868b)`、`var(--c-line, #00000014)`
  - 强调与反馈：`var(--c-main, #0071e3)`、`var(--c-ok, #0a7c50)`、`var(--c-err, #dc2626)`
  - 表面与标题：`var(--bg-glass)`、`var(--bg-main)`、`var(--bg-head)`、`var(--sh-head)`
  - 布局节奏：`var(--w-max)`、`var(--pad-x)`、`var(--inset-x)`、`var(--sp-sec)`
- 按钮样式统一在 JS 中 `import '../Btn/_.js'` 并复用类名，禁止在业务组件或 `demo/_.styl` 中重写按钮尺寸和背景：
  - `.Btn` / `.Btn.Main` / `.Btn.Err`：常规、主色与警示按钮
  - `.BtnC`：`44x44px` 圆形悬浮工具按钮（`Back`、`I18nBtn`、`SearchBtn` 共用）
  - `.BtnIco`：`32x32px` 行内图标按钮（自动 `flex-shrink: 0` 防挤压换行）
- 页面或单组件调试背景统一通过 JS `import '../Bg/_.js'` 复用无缝丝绸柔光画布，不复制粘贴渐变背景。

## 2. 作用域与类名防冲突

- 样式全部写在组件自身根类名之下（如 `.Card`、`.Tab`、`.Box`）。
- 组件内部子元素类名严禁与其他组件根类名同名，防止组合挂载时样式串扰：
  - `Box` 弹窗内容壳使用 `.BoxCard`，不与 `Card` 组件的 `.Card` 重名
  - `Tab` 标签栏使用 `.TabNav`，不与 `Nav` 组件的 `.Nav` 重名（避免继承 `pointer-events: none`）
  - `Scroll` 演示条目使用 `.Item`，不与 `.Card` 重名
- 禁止在 `_.styl` 或 `demo/_.styl` 中跨组件 `@import`；依赖样式统一通过 JS `import '../Other/_.js'` 自动带入。

## 3. 无缝液态玻璃设计细节

- 去大白盒嵌套：内容直接排版在 `Bg` 流体画布上，避免厚重白底大面板与通栏白条顶栏。
- 下拉菜单使用 [Select](../../../ui/Select/) 的定制毛玻璃浮层 `.SelMenu`，避免直接弹出浏览器原生黑框 `<select>` 菜单破坏质感。
- 移动端与对齐细节：
  - 搜索弹窗内列表容器 `.CardLi` 与顶部输入框 `.SearchHead` 保持左右边线零偏差对齐
  - 移动端搜索弹窗靠上对齐以避开软键盘，输入框字号不小于 `16px` 防止 iOS 自动放大
  - 窄屏网格自动收拢为单列，保证页面 `scrollWidth <= innerWidth`

## 4. Stylus、字体与资源编写要求

- 禁止在普通组件与 `demo/` 的 `.styl` 中设置 `font-family`；全站在线可变字体通过 [site.nt](../../../site/site.nt) `css:` 字段统一注入（默认加载 `18s` 字体包的 `t` 无衬线体与 `c` 等宽体），[Bg](../../../ui/Bg/) 通过 `@layer base` 统一设置全局字体、表单控件字体继承与 `.Mono` 等宽工具类（等宽展示或输入统一加 `Mono` 类或使用 `<code>`/`<pre>`）。
- 编写标准 CSS 属性，不手写 `-webkit-` 前缀；样式长度单位一律使用 `px`（禁用 `rem`、`em`、`pt`、`cm` 等单位，百分比 `%` 与视口约束 `dvh`/`vw` 除外），像素尺寸尽量取整数；`bun i` 会自动安装 git `pre-commit` 钩子，提交时自动检查改动的 `.styl`/`.css` 文件并提示违规单位。
- Stylus 仅使用基础缩进与变量，禁用自定义函数或复杂混入。
- 通用折线箭头、对勾和圆形清除图标由 `Lg` 提供，分别使用 `var(--ico-chevron)`、`var(--ico-check)` 和 `var(--ico-clear)`。用 CSS 调整方向、大小和颜色。箭头默认向右，返回按钮和前进按钮需适配从右往左排版。
- 静态图标放在 `ui/<Comp>/svg/`，演示专用图标放在 `demo/svg/`。样式通过 `url('./svg/name.svg')` 引用文件，彩色图标用 `background-image`，随文字变色的图标用 `mask-image` 和 `background-color currentColor`。JS 只切换类名或动态几何参数。

## 5. SVG 压缩与分发

- 在本仓库运行 `bun i` 会自动安装 `pre-commit` 钩子。提交时，SVGO 只压缩暂存的 SVG，保留元素 ID 和独立路径。若同一文件还有未暂存的修改，钩子只更新暂存区。开发、构建和浏览器运行时均不执行 SVGO。
- 直接引用 SVG 文件，无需手写 Base64 或转义。构建工具将内联图形编码成文本 Data URL，转义颜色中的 `#`、尺寸中的 `%` 等字符，保留文件名后的 `#id`。
- `webc dl` 保留 SVG 文件和相对路径。`webc pub` 将单个组件独用的图形内联到组件样式中。多个组件引用相同图形时，生成共享的 `svg/<hash>.js`，由相关组件导入。
- 在线站点默认内联不超过 4 KiB 的 SVG，较大的图形单独输出。重复的内联图形通过 CSS 变量复用。离线 App 将图形打包到 `app.js`。
