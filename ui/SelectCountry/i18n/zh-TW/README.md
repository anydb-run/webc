# 可搜尋的國家或地區選擇框

展開清單直接選擇，或輸入目前語言的名稱、英文名、兩位地區代碼或電話區號進行篩選。使用方向鍵和 Enter 確認，Esc 取消。輸入框會顯示在地化名稱，回調會傳回穩定的兩位地區代碼。

```js
const country = SelectCountry(form)
```

```js
const country = SelectCountry(form, onChange, 'CA')
country.setVal('JP')
```

- `SelectCountry(dom, onChange?, value?)` 預設會根據目前介面語言推斷初始地區。切換語言時會保留選項和正在輸入的搜尋詞。
- `input` 為原生輸入框。`getVal()` 傳回已確認的地區代碼。`isEditing()` 表示正在搜尋。
- `setVal(code, notify = false)` 更新選擇，預設不觸發回調。`unmount()` 清理節點、監聽器與語言訂閱。
- 選擇器複用 [SelectSearch](https://webc.site/zh/ui/SelectSearch) 的鍵盤互動與虛擬捲軸。與 [InputPhone](https://webc.site/zh/ui/InputPhone) 共用 [country](https://webc.site/zh/ui/country) 資料。一個地區只顯示一次，共用區號的不同地區可分別選擇。
