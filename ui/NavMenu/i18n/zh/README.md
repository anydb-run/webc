# NavMenu 响应式顶部导航菜单

桌面端横向展示相互独立的玻璃胶囊导航链接（复用 `Btn` 的 `.BtnP`，与右侧 `.BtnC` 同高同质感，当前项 `.A` 以内凹阴影标识），视口宽度 `<= 700px` 自动折叠为圆形汉堡按钮，点击弹出 `ui/Side` 侧边抽屉导航，同时支持渐进式水合静态渲染的 HTML `<a>` 链接列表。

## 用法

```js
import NavMenu, { navMenuHydrate } from '@webc.site/ui/NavMenu.js'

// 客户端渲染
const [setItems, setActive, unmount] = NavMenu(
  nav_left,
  [
    ['首页', '/zh/', true],
    ['文档', '/zh/doc/dev', false],
    ['组件', '/zh/ui/', false]
  ],
  { pop_dom: document.body }
)

// SSG 静态 HTML 渐进水合（保留 SEO 直出 <a> 标签）
const un = navMenuHydrate(document.getElementById('NavMenu'), {
  pop_dom: document.body
})
```

## 特性

- 桌面端 `.NavList > .NavLink.BtnP` 与移动端抽屉 `.NavDrawer > .NavLink` 共用同一状态
- 桌面端链接样式完全来自 `.BtnP`，无额外外框，左缘与页面内容 `.PageW` 同线，无需负外边距补偿
- 支持 SSG 预渲染直出与 Web 客户端渲染
