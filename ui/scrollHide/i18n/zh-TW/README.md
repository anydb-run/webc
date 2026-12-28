# 滾動下滑隱藏上滑顯示

監聽滾動容器方向，帶防抖閾值地觸發導覽列或懸浮工具列收起與顯示狀態。

## 接入要點

必要參數是滾動容器和 `onChange(hidden, floated)`。`offset` 決定開始懸浮的位置，`delta` 決定滾動多少才改變顯隱。回調只在狀態發生變化時觸發，離開頁面時呼叫返回的解綁函數。

## 使用範例

```js
import scrollHide from './ui/scrollHide/_.js'

const un = scrollHide(scroll_view, (hide) => {
  nav.classList.toggle('Hide', hide)
})
```

## 參數與傳回值

- `scroll_view`：滾動監聽容器元素
- `onChange(hide)`：狀態變化回調，下滑隱藏傳 `true`，上滑顯示傳 `false`
- `offset = 48`：頂部安全閾值，捲動距離不超過該值時始終顯示
- `delta = 6`：防抖步長閾值，過濾微小抖動避免頻繁閃爍
- 返回清理函數 `unmount()`，用於解綁捲動監聽
