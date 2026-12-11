# 年份分组日期卡片时间线导航

面向博客文章列表与版本日志的吸顶年份时间线导航，桌面端以无外阴影液态玻璃卡片与 `3px double` 选中框呈现，移动端（`<= 860px`）自动收拢为横向吸附滑轨并搭配 `Side` 全量归档抽屉，支持 CSR 渲染与 SSG 静态水合。

## 使用示例

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  '博客',
  [['2026', [['引擎发布', '12-06', '/blog/release', true, '2026-12-06']]]],
  document.body,
  (href) => {}
)

// 渐进水合静态 DOM
const unHydrate = timelineHydrate(document.getElementById('BlogSide'), document.body)
```

## 参数与导出

- 默认导出 `Timeline(dom, title, group_li, pop_dom, onPick, extraRender)`：返回 `{ setGroups, setActive, setTitle, unmount }`
- 命名导出 `timelineHydrate(root, pop_dom, onPick)`：居中移动端高亮卡片并为触发按钮挂载归档抽屉，返回卸载函数
- `timelineHydrate` 同时挂载标签筛选（`./tag.js`）：SSR 直出的 `.TlTagSel` 下拉（`.Select` 结构，选项 `.Opt[data-tag]`，空值为全部）水合为 `ui/Select` 实例，选择后按卡片 `data-tag` 隐藏不匹配卡片与空年份，当前打开的文章始终保留
