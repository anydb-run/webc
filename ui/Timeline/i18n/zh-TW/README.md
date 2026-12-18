# 年份分組日期卡片時間線導航

用於部落格文章清單與版本日誌的年份分組日期卡片清單，桌面端為固定側邊欄，窄螢幕（`<= 860px`）退化为頁面寬度的普通清單，支援 CSR 渲染與 SSG 靜態水合。

## 使用範例

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  '部落格',
  [['2026', [['引擎發布', '12-06', '/blog/release', true, '2026-12-06']]]],
  (href) => {}
)

// 漸進式水合靜態 DOM（掛載標籤選單篩選）
const unHydrate = timelineHydrate(document.getElementById('BlogSide'))
```

## 參數與匯出

- 預設匯出 `Timeline(dom, title, group_li, onPick, extraRender)`：回傳 `{ setGroups, setActive, setTitle, unmount }`
- 命名匯出 `timelineHydrate(root)`：將 SSR 直接輸出的 `.TagFilter` 選單水合為 `ui/TagFilter`，依據卡片 `data-tag` 隱藏不相符的卡片與空白年份，回傳解除安裝函式
