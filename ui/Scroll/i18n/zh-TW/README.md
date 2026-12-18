# 輕量虛擬疊加捲動軸容器

隱藏原生捲動軸，並在縱橫雙軸繪製懸浮拖曳滑桿。

## 使用範例

```js
const [inner, sync, unmount] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## 參數與傳回值

- `dom`：外層設定高度或寬度的宿主節點
- 軸向：滾動方向，`'v'`（縱向）或 `'h'`（橫向）
- `cls`：附加樣式類別名稱
- 返回 `[inner, sync, unmount]`：內容容器、尺寸重新計算函數與銷毀函數
