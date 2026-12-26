# 延遲顯現的頂部重新整理進度條（支援單例冪等與並行計數）

在可視區域頂端顯示延遲顯現的載入進度條，預設延遲 200 毫秒以避免快速請求造成閃爍，多次並行呼叫會自動合併為同一條進度條。

## 接入要點

單個異步任務可以直接交給 `barRun(fn)`，執行結束或拋錯都會停止計時。手動接入時，每次 `barStart()` 都要儲存自己的 `done`。例如把 `() => barStart()` 交給 [路由](https://webc.site/zh/ui/router) 的 `setOnStart`，路由會在本次導航結束時呼叫它。

## 使用範例

```js
const done = barStart()
try {
  await loadData()
} finally {
  done()
}

await barRun(() => loadData(), 200)
```

## 參數與匯出

- `barStart(delay_ms = 200, host = null)`：啟動一次載入計數並回傳冪等的 `done()` 結束函式，重複呼叫 `done()` 亦安全
- `barRun(fn, delay_ms = 200, host = null)`：包裝非同步任務，自動啟停進度條並回傳任務結果
- `barDone(host)`：強制完成並清除指定宿主上的進度條
- `delay_ms`：延遲顯現的毫秒數，`0` 表示立即顯現
- `host`：掛載的容器節點，預設為 `document.body`
- 預設匯出同 `barStart`
