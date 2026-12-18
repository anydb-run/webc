# 滾動錨點高亮追蹤

輕量純 JS 滾動監聽器，即時計算視窗或滾動容器內目前閱讀到的標題索引，驅動側欄目錄自動高亮；同時提供標題自動掃描工具 `spyScan`。

## 使用範例

```js
import scrollSpy, { spyScan } from './ui/scrollSpy/_.js'

const heading_li = spyScan(article_el),
  un = scrollSpy(
    heading_li.map(([, , , el]) => el),
    (idx) => setActive(idx)
  )
```

## 參數與匯出

- 預設匯出 `scrollSpy(target_li, onActive, scroll_view = window, offset = 110)`：`target_li` 固定為元素陣列，監聽 `scroll_view` 捲動事件，當命中元素下標變化時回調 `onActive(idx, el)`，回傳清理函數 `unmount()`
- 命名匯出 `spyScan(container, sel = 'h2[id], h3[id]')`：掃描容器內帶 `id` 的標題元素，回傳 `[[id, text, level, el], ...]`
