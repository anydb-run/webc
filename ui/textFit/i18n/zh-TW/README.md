# 文字字級自適應

使用離屏畫布測量與動態規劃斷行，在零 DOM 重排前提下自動計算最均衡且貼合容器寬度的字級。

## 接入要點

預設匯出 `textFit(el, min_size = 16, max_size = 26, prop = '', max_lines = 4)`。回傳 `[sync, stop]`。傳入 `prop` 時寫入指定 CSS 變數（例如 `'--hero-size'`），省略時直接寫入 `fontSize`。

元件在掛載時立即計算一次，並複用 `dom/resize.js` 的 `watchLayout` 同時監聽 `ResizeObserver`、`document.fonts.ready` 與 `loadingdone`；文字或語言切換後呼叫 `sync()` 刷新。內容為空或容器寬度為 `0` 時跳過更新。呼叫 `stop()` 會斷開監聽並清除寫入的內聯樣式或變數。

純演算法入口 `ui/textFit/fit.js` 不依賴 DOM，可單獨匯入並在測試或建置期重複使用。

## 使用範例

```js
const [sync, stop] = textFit(brief_el, 16, 26, '--hero-size')
// 文案變更後手動觸發
sync()
// 卸載時清理
stop()
```

## 參數與回傳值

- `el`：需要自適應字級的文字元素
- `min_size = 16`：最小字級（px）
- `max_size = 26`：最大字級（px）
- `prop = ''`：目標 CSS 變數名稱，為空則寫入 `el.style.fontSize`
- `max_lines = 4`：允許的最大行數
- 回傳 `[sync, stop]`：手動重算函式與冪等清理函式
