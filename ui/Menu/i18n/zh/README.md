# 吸顶磨砂侧栏导航菜单

无缝液态玻璃吸顶侧边导航面板（无外阴影），通过 `var(--nav-top, 68px)` 随顶部导航栏收起/显现平滑联动定位并限制可视区高度，内置标题分割线、多级缩进（`.L3`）与当前态左侧蓝色指示条，支持 CSR 动态渲染与 SSG 渐进水合。

## 使用示例

```js
import Menu, { menuHydrate } from './ui/Menu/_.js'

const { setItems, setActive, setTitle, unmount } = Menu(
  host,
  '文档',
  [
    ['快速上手', '#start', true],
    ['目录结构', '#tree', false, 3]
  ],
  { onPick: (href, idx) => {} }
)

// 渐进水合静态渲染 DOM
const [syncActive, unHydrate] = menuHydrate(document.querySelector('.Menu'))
```

## 参数与导出

- 默认导出 `Menu(dom, title, item_li, { onPick, cls })`：条目指 `[label, href, active, level]`，返回 `{ setItems, setActive, setTitle, unmount }`
- 命名导出 `menuHydrate(root, { onPick })`：直接接管预渲染的 `.Menu` 节点，返回 `[setActive, unmount]`
