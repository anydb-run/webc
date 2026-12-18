# 年份分组日期卡片时间线导航

面向博客文章列表与版本日志的年份分组日期卡片列表，桌面端为吸顶侧栏，窄屏（`<= 860px`）退化为页面宽度的普通列表，支持 CSR 渲染与 SSG 静态水合。

## 接入要点

时间线以分组列表作为数据源。传入 `onPick(href, name)` 后由应用处理跳转。`init(title, group_li)` 同步更新标题、年份分组和总数。`setActive(indexOrHref)` 单独更新当前项。静态页面只需调用 `timelineHydrate(root)` 接管标签筛选。

## 使用示例

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const [init, setActive, unmount] = Timeline(host, navigate)
init('博客', [
  ['2026', [['引擎发布', '12-06', '/blog/release', true, '2026-12-06']]]
])

// 渐进水合静态 DOM（挂载标签下拉筛选）
const unHydrate = timelineHydrate(document.getElementById('BlogSide'))
```

## 参数与导出

- `Timeline(dom, onPick = null, extraRender = null)` 返回 `[init, setActive, unmount]`。
- `init(title, group_li)` 更新标题、分组和数量。每个分组为 `[年份, 文章列表]`，每篇文章为 `[标题, 日期, 链接, 是否选中, ISO 日期]`，链接默认空字符串，选中默认假，ISO 日期省略时使用显示的日期文本。
- `setActive(indexOrHref)` 按从零开始的下标或链接地址更新当前项。传入 `onPick(href, name)` 后，点击卡片会阻止原生跳转并回调，回调返回后由应用决定导航。
- `extraRender(act)` 在首次挂载时接收操作区节点，可追加按钮或组件并返回清理函数。
- 命名导出 `timelineHydrate(root)`：把 SSR 直出的 `.TagFilter` 下拉水合为 `ui/TagFilter`，按卡片 `data-tag` 隐藏不匹配卡片与空年份，返回卸载函数。
