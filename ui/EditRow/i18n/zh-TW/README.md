# 在原行編輯並儲存

左側顯示欄位名稱和目前值，空值僅顯示欄位名稱。點擊鉛筆展開表單，按 Enter 鍵儲存或按 Esc 鍵取消。欄位驗證由 [Input](https://webc.site/zh/ui/Input) 處理。當送出被拒絕或請求發生異常時，會在操作按鈕上方顯示提示，並保留草稿以便重新嘗試。

```js
const editor = (form, value) => {
    const [input, label, drop] = Input(form, value)
    label('城市')
    inputRequired(input)
    return [input, () => input.value.trim() || null, drop]
  },
  [init, start, unmount] = EditRow(dom, 'Lisbon', editor, onSaved)

init('所在城市', '請輸入城市名')
```

- `EditRow(dom, value, editor, onSaved?, render?)` 會接收目前的字串和編輯器。預設以文字顯示，也可透過 `render(dom, value)` 顯示頭像等內容，並可選回傳清理函式。
- `editor(form, value)` 回傳 `[第一個輸入框, submit, unmount]`。送出時呼叫 `submit()`，成功則回傳新的顯示字串，被拒絕則回傳 `null`，發生異常則直接拋出。支援非同步送出，失敗後仍會保留輸入內容。
- `init(title, invalid?, action?)` 會更新欄位名稱、拒絕提示和圖示提示，同時保留正在編輯的內容。外部按鈕也可呼叫 `start(button)` 開始編輯。
- 成功後會呼叫 `onSaved(value)`。呼叫 `unmount()` 會清理表單和顯示內容，已送出的儲存內容仍會通知呼叫方。

## 單獨使用顯示列和表單

- `editLine(dom, onEdit, pos?)` 會回傳顯示列。呼叫 `init(title, value, action)` 可更新文字內容。左側的 `leading` 可用來掛載頭像，`current` 則顯示目前值。鉛筆圖示會使用 [Pop](https://webc.site/zh/ui/Pop) 顯示操作提示，預設位置在左側。點擊鉛筆圖示會呼叫 `onEdit`，離開頁面時則會呼叫 `unmount()`。
- `editForm(dom, editor, value, onSaved, onCancel)` 會將表單掛載到指定的容器內，並回傳 `[init, unmount]`。呼叫 `init(invalid)` 可設定拒絕提示。編輯器可接收第三個參數作為儲存按鈕，在內容準備好前可設定 `disabled`。
- 只修改一行短文字時，可直接使用 [InlineEdit](https://webc.site/zh/ui/InlineEdit)。
