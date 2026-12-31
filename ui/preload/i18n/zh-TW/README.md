# preload 模組預載

`preload(loader)` 會回傳 `[load, peek]`。首次呼叫 `load()` 才會開始載入，同一模組的並發呼叫會共用一個 Promise。失敗後下次呼叫會重新載入。`peek()` 會同步回傳已載入的模組，尚未完成時回傳 `undefined`。

`onIntent(button, load)` 會在指標進入、按下或鍵盤聚焦時進行預載，回傳取消監聽的函式。建議只預載模組，等到使用者點擊後再請求業務資料，並使用 `lazyView` 或 `lazyDialog` 顯示等待與重試。

## 參數與匯出

- `loadCached(loader)` 傳回一個載入函式。首次呼叫與並發呼叫會共用同一個 Promise，成功後會同步傳回快取值，失敗後可重新嘗試。適用於需要同步掛載已載入組件的場景。
- `loadOnce(loader)` 只會回傳載入函式，適合不需要同步讀取結果的按鈕與彈窗。並發呼叫會共用同一個 Promise，失敗後可以重試。
- `preload(loader)`：`loader()` 會回傳 Promise 或可等待的模組匯入結果。`load()` 會回傳共用的載入 Promise，載入失敗時會清空快取以供下次重試，`peek()` 會回傳已完成的模組。
- `onIntent(el, load)`：監聽 `el` 的 `pointerenter`、`pointerdown` 和 `focus` 事件並呼叫 `load()`，回傳取消監聽的函式。事件觸發時會忽略載入錯誤，正式載入時仍可再次呼叫 `load()` 並處理錯誤。
