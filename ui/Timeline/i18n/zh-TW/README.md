# 年份分組日期卡片時間線導航

針對部落格文章清單與版本日誌的吸頂年份時間線導航，桌面端以無外陰影的液態玻璃卡片與 `3px double` 選取框呈現，行動端（`<= 860px`）自動收縮為水平吸附式滑軌並搭配 `Side` 完整歸檔抽屌，支援 CSR 渲染與 SSG 靜態水合。

## 使用範例

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  '部落格',
  [['2026', [['引擎發布', '12-06', '/blog/release', true, '2026-12-06']]]],
  document.body,
  (href) => {}
)

// 漸進式水合靜態 DOM
const unHydrate = timelineHydrate(document.getElementById('BlogSide'), document.body)
```

## 參數與匯出

- 預設匯出 `Timeline(dom, title, group_li, pop_dom, onPick, extraRender)`：回傳 `{ setGroups, setActive, setTitle, unmount }`
- 命名匯出 `timelineHydrate(root, pop_dom, onPick)`：置中行動端高亮卡片並為觸發按鈕掛載歸檔抽屌，回傳解除安裝函式
