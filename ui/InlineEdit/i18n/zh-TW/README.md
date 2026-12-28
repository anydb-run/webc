# 原地編輯單行文字

適用於使用者名稱、暱稱等短文本。點選鉛筆圖示或雙擊目前值，輸入欄位會取代顯示行並選取原文。按 Enter 或點選對勾儲存，按 Esc 或點選叉號取消。移開焦點會保留草稿。

```js
const [init, start, unmount] = InlineEdit(dom, 'Mira', rename, onSaved, 'nickname')
init('使用者名稱', '該使用者名稱已被佔用')
```

- `rename(value)` 會收到已去除首尾空格的文字。儲存成功回傳 `1`，拒絕回傳 `0`，網路錯誤則直接拋出。支援異步回傳。
- 空白內容無法送出。內容未變更時會直接收起。儲存失敗會保留輸入，修改後可重新嘗試。只有在實際變更成功時，才會呼叫可選的 `onSaved(value)`。
- 最後一個參數是原生輸入欄位的 `autocomplete`，預設為 `off`。
- `init(title, invalid?)` 會更新標籤與拒絕提示。切換語言時可再次呼叫，目前的輸入內容會維持不變。
- 外部按鈕可呼叫 `start()` 開始編輯。離開頁面時請呼叫 `unmount()`。

多個輸入欄位一起送出時，可使用 [EditRow](https://webc.site/zh/ui/EditRow) 的 `editForm` 在獨立頁面掛載表單。
