# VirtualList 虛擬清單

搭配 `Scroll` 按可見範圍渲染長清單，支援換行和等高網格行。範例包含一萬筆記錄。

`VirtualList(view, list, estimate, render, grid = false)` 回傳 `{ init, reveal, unmount }`。

- `view` 傳入 `scrollView(inner)`，`list` 是容納選項的元素，通常就是 `inner`。
- `estimate` 是每行預估高度，單位為像素，不含網格間距。多列網格傳入 `grid = true`。
- `render(start, end)` 同步更新直接子元素，範圍包含起點，不含終點。點擊時需將局部序號加上 `start`。
- `init(count)` 在資料變化後重置位置。最多 32 項時直接渲染全部。
- `reveal(index, block)` 定位到指定項，預設僅滾動必要距離，也可傳入 `'center'` 置中。
- `unmount()` 解除監聽並還原佔位樣式，清單子元素由呼叫方管理。
