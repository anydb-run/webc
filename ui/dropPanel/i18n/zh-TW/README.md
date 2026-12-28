# 在觸發按鈕附近展開浮層並管理關閉時機

供 Select、SelectSearch、DropMenu 和 InputDate 複用。搭配 Lg 的 LgPanel 樣式統一邊框、圓角、背景與陰影。浮層使用瀏覽器頂層，避免被滾動容器裁切。調用方負責內容、角色、觸發事件和打開後的焦點。

```js
const panel = dropPanel(root, trigger, menu)
panel.open()
```

- `root` 包含觸發按鈕 `trigger` 和浮層 `menu`。第四個參數可指定定位元素，預設用按鈕。
- 第五個參數 `fit(menu, width, height)` 可按外層行的寬度和可用高度調整網格大小，優先在上方顯示。
- `isOpen()` 查詢狀態。觸發元素的 `aria-expanded` 表示展開狀態，浮層樣式可用 `:popover-open` 選擇。`position()` 在內容變化後重新定位。
- `close()` 收起，`dismiss()` 同時把焦點還給按鈕。按 Esc 等同於 `dismiss()`。點擊外部、焦點移出、滾動外層或調整窗口大小時收起。
- `unmount()` 收起並清理監聽，節點由調用方移除。
