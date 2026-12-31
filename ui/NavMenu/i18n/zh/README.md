# NavMenu 响应式顶部导航菜单

桌面端横向展示相互独立的玻璃胶囊导航链接（复用 `Btn` 的 `.BtnP`，与右侧 `.BtnC` 同高同质感，当前项 `.A` 以内凹阴影标识），视口宽度 `<= 700px` 自动折叠为圆形汉堡按钮，首次点击时按需加载 `ui/Side` 侧边抽屉导航，同时支持渐进式水合静态渲染的 HTML `<a>` 链接列表。

## 接入要点

调用 `NavMenu(dom, pop_dom?, onPick?)` 挂载，返回 `[init, setActive, unmount]`。用 `init(items, active?)` 同时设置链接和当前页，每项只需 `[label, href]`。当前页可以传链接地址或从 0 开始的下标，省略时沿用上一次的选择。单独切换当前页用 `setActive(key)`。

桌面导航和移动抽屉共用可选的 `onPick(href, index, label)`，无需返回值。传入回调后由应用处理跳转。静态导航调用 `navMenuHydrate` 绑定已有链接，卸载时调用返回的清理函数。

## 用法

```js
import NavMenu, { navMenuHydrate } from '@webc.site/ui/NavMenu.js'

// 客户端渲染
const [init, setActive, unmount] = NavMenu(nav_left, document.body)
init([
  ['首页', '/zh/'],
  ['文档', '/zh/doc/dev'],
  ['组件', '/zh/ui/']
], '/zh/')

// SSG 静态 HTML 渐进水合（保留 SEO 直出 <a> 标签）
const un = navMenuHydrate(document.getElementById('NavMenu'), document.body)
```

## 特性

- 桌面端 `.NavList > .NavLink.BtnP` 与移动端抽屉 `.NavDrawer > .NavLink` 共用同一状态
- 桌面端链接样式完全来自 `.BtnP`，无额外外框，左缘与页面内容 `.PageW` 同线，无需负外边距补偿
- 支持 SSG 预渲染直出与 Web 客户端渲染

## 参数与导出

- 默认导出 `NavMenu(dom, pop_dom = null, onPick = null)`，返回 `[init, setActive, unmount]`。`pop_dom` 是移动抽屉挂载容器，省略时使用菜单根节点。
- `init(items, active = 上次选择)` 设置链接列表和当前项。每项是 `[label, href]`，`active` 可传链接地址或从零开始的下标。
- `setActive(indexOrHref)` 更新当前项并收起移动抽屉。`onPick(href, index, label)` 在桌面或抽屉点击时触发，触发前已更新当前项并阻止原生跳转。
- 命名导出 `navMenuHydrate(root, pop_dom = $root(), onPick = null)`：接管预渲染的 `.NavMenu`，`pop_dom` 默认页面根节点，返回卸载函数。缺少按钮或列表时返回空操作函数。
