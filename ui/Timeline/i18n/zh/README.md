# 年份分组日期卡片时间线导航

面向博客文章列表与版本日志的年份分组日期卡片列表，桌面端为吸顶侧栏，窄屏（`<= 860px`）退化为页面宽度的普通列表，支持 CSR 渲染与 SSG 静态水合。

## 使用示例

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  '博客',
  [['2026', [['引擎发布', '12-06', '/blog/release', true, '2026-12-06']]]],
  { onPick: (href) => {} }
)

// 渐进水合静态 DOM（挂载标签下拉筛选）
const unHydrate = timelineHydrate(document.getElementById('BlogSide'))
```

## 参数与导出

- 默认导出 `Timeline(dom, title, group_li, { onPick, extraRender })`：返回 `{ setGroups, setActive, setTitle, unmount }`
- 命名导出 `timelineHydrate(root)`：把 SSR 直出的 `.TagFilter` 下拉水合为 `ui/TagFilter`，按卡片 `data-tag` 隐藏不匹配卡片与空年份，返回卸载函数
