# 吸顶磨砂侧栏导航菜单

无缝液态玻璃吸顶侧边导航面板（无外阴影），通过 `var(--nav-top, 68px)` 随顶部导航栏收起/显现平滑联动定位并限制可视区高度，内置标题分割线、多级缩进（`.L3`）与当前态左侧蓝色指示条，支持 CSR 动态渲染与 SSG 渐进水合。

滚动条悬浮在菜单上方，显隐时不改变菜单项的宽度。选中项与面板两侧等距。

## 接入要点

传入 `[label, href, active, level]` 列表即可保留链接原生行为。需要站内导航时传 `onPick(href, index, label)`，选中项会先更新。已有静态菜单可以直接用 `menuHydrate` 绑定。卸载时调用对应的清理函数。

## 使用示例

```js
import Menu, { menuHydrate } from './ui/Menu/_.js'

const { init, setActive, unmount } = Menu(host, navigate)
init('文档', [
  ['快速上手', '#start', true],
  ['目录结构', '#tree', false, 3]
])

// 渐进水合静态渲染 DOM
const [syncActive, unHydrate] = menuHydrate(document.querySelector('.Menu'))
```

## 参数与导出

- `Menu(dom, onPick = null, cls = '')` 挂载侧栏并返回 `{ root, init, setActive, unmount }`。`cls` 追加到根节点类名。
- `init(title, item_li)` 同步更新标题与链接列表。每项为 `[label, href, active?, level?]`，`level` 大于 2 时使用 `.L3` 等缩进类，省略时按一级项处理。标题为空字符串时隐藏标题栏。
- `setActive(indexOrHref)` 按从零开始的下标或链接地址更新当前项并滚动到可见位置。
- 传入 `onPick(href, index, label)` 后，点击链接前会更新当前项、阻止原生跳转并回调，回调返回后由应用决定导航。
- 命名导出 `menuHydrate(root, onPick = null)`：直接接管预渲染的 `.Menu` 节点并返回 `[setActive, unmount]`。节点缺少 `.MenuList` 时返回空操作函数。
