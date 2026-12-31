# 輕量虛擬疊加捲動軸容器

隱藏原生捲動軸，並在縱橫雙軸繪製懸浮拖曳滑桿。

## 接入重點

先給宿主留出可滾動的高度或寬度，再把子內容掛到返回的 `inner`。非同步插入、刪除內容或從隱藏變為可見後呼叫 `sync()` 更新滾動條。卸載時先清理子內容，再呼叫 `unmount()`。

## 使用範例

```js
const [inner, sync, unmount] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## 參數與傳回值

- `dom`：外層設定高度或寬度的宿主節點
- 軸向：滾動方向，`'v'`（縱向）或 `'h'`（橫向）
- `cls` 為附加樣式類名。下拉框等不定高的直向列表可用 `Scroll(container, 'v', 'Fit')`，在滾動元件根節點 `.Scroll.V.Fit` 上設定 `max-height`。內容較少時高度隨內容收縮，超出上限時自動為滾動條留出空間。
- 返回 `[inner, sync, unmount]`：內容容器、尺寸重新計算函數與銷毀函數
- 需要監聽滾動、定位或重設時，用命名匯出 `scrollView(inner)` 取得實際滾動節點。
