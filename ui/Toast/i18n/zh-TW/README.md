# 堆疊式輕量訊息提示條（支援普通與錯誤態）

在螢幕右上角堆疊顯示可手動關閉或自動消失的訊息浮條。

## 接入要點

使用 `toast(msg)` 或 `toastErr(msg)` 顯示一則文字訊息。需要內嵌操作時使用 `toastRender(render)`，`render(body, close)` 可回傳清理函式。持續提示請將逾時設為 0，並保存回傳的關閉函式，於任務結束時呼叫。

## 使用範例

```js
toast('已儲存修改', 3)
toastRender((body, close) => {
  body.textContent = '自訂內容'
  close()
})
toastErr('網路請求失敗')
```

## 參數與匯出

- `toast(msg, timeout_s = 5, dom = null)`：顯示純文字提示列並回傳 `close()` 關閉函式，`timeout_s = 0` 時不會自動關閉
- `toastRender(render, timeout_s = 5, dom = null)`：由 `render(body, close)` 自訂內容並回傳清理函式
- `toastErr(msg, timeout_s = 5, dom = null)`：共用底層實作，顯示紅色錯誤樣式的文字提示列
- 預設匯出同 `toast`
