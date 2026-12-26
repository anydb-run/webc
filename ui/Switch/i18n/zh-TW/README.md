# 切換一項設定

點選文字、點選開關，或是聚焦後按下空白鍵，都能進行切換。開關使用原生的核取方塊，支援表單提交、重設以及鍵盤操作。

```js
const [input, init, unmount] = Switch(dom, true, showAvatar)
init('已有頭像')
```

- `Switch(dom, checked, onChange)` 預設為關閉。使用者切換時會呼叫可選的 `onChange(checked)`，並傳入布林值。
- `init(text)` 會設定可見標籤與螢幕閱讀器名稱。切換語言時可以再次呼叫，開關狀態會維持不變。
- 使用 `input.checked` 讀取或設定狀態。以程式碼賦值時不會觸發回呼。設定 `input.disabled = true` 可暫時停用開關。
- 呼叫 `unmount()` 會移除節點與事件監聽器。
