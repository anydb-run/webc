# NavMenu 响应式顶部导航菜单

桌面端横向展示玻璃胶囊导航链接（当前激活项带有双线描边高光 `.A`），视口宽度 `<= 700px` 自动折叠为圆形汉堡按钮，点击弹出 `ui/Side` 侧边抽屉导航，同时支持渐进式水合静态渲染的 HTML `<a>` 链接列表。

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
  document.body
)

// SSG 静态 HTML 渐进水合（保留 SEO 直出 <a> 标签）
const un = navMenuHydrate(document.getElementById('NavMenu'), document.body)
```

## 特性

- 桌面端 `.NavList > .NavLink` 与移动端抽屉 `.NavDrawer > .NavLink` 共用同一状态
- 激活态 `.A` 采用玻璃拟态与 `3px double` 双边框质感
- 支持 SSG 预渲染直出、Web CSR 与 Lynx PAPI 跨端
