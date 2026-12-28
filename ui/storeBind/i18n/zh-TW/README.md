# 雙向綁定本地儲存與頁面狀態

在瀏覽器中按鍵名綁定字串。複用 [store](https://webc.site/zh/ui/store) 讀寫 localStorage、[rx](https://webc.site/zh/ui/rx) 同步同頁實例，以及 [dom](https://webc.site/zh/ui/dom) 共享跨標籤頁的 storage 監聽。

```js
const [save, unbind] = storeBind('draft:title', (value) => {
  input.value = value
})
const off = $on(input, 'input', () => save(input.value))
const unmount = $un([unbind, off])
```

- `storeBind(key, apply)` 傳入非空鍵名與更新函式。首次綁定時立即呼叫 `apply(value)`。無記錄或儲存不可用時傳入空字串。
- `save(value)` 寫入字串並通知其他同名綁定，不回寫發起方。重複值不通知。跨標籤頁修改或清除記錄時重新讀取該鍵。
- 不同欄位使用不同鍵名。儲存不可用時仍可同步目前頁面的已掛載實例。
- `unbind()` 解除綁定並停用本次傳回的寫入函式。可重複呼叫。
