# 支援依名稱、簡碼與別名搜尋的單選下拉選單

輸入關鍵字篩選選項，使用方向鍵與 Enter 鍵確認，或使用滑鼠、觸控點選。Esc 取消編輯並還原原選項。離開輸入框時，完整相符的內容會自動確認。浮層使用 [dropPanel](https://webc.site/zh/ui/dropPanel) 定位，長清單複用 [Scroll](https://webc.site/zh/ui/Scroll) 的虛擬捲動條，篩選後隨內容調整高度。

```js
const city = SelectSearch(form)
city.init('城市', [['tokyo', '東京'], ['paris', '巴黎']])
```

```js
const airport = SelectSearch(form, onChange, form)
airport.init('機場', [
  ['pudong', '上海浦東', 'PVG', ['Shanghai', '浦東']],
  ['haneda', '東京羽田', 'HND', ['Tokyo', '羽田']]
], 'haneda')
```

- `SelectSearch(dom, onChange?, anchor?)` 掛載於 `dom` 內。使用者確認新選項時會呼叫 `onChange(value)`。浮層預設與輸入框等寬，也可傳入組合表單列作為對齊元素。
- `init(label, item_li, value?)` 原地更新標籤與選項。每個項目為 `[唯一值, 名稱, 簡碼?, 別名清單?]`，各欄位均使用字串，別名清單為字串陣列。名稱支援部分比對，簡碼與別名支援前綴比對。設定簡碼時，選取後會顯示簡碼，名稱則浮現於上方。
- 省略 `value` 時保留目前選取，失效時選取第一項。空清單會停用輸入框。更新清單時會保留正在輸入的關鍵字。
- `input` 是原生輸入框。`getVal()` 傳回已確認的值，空清單時傳回空字串。`isEditing()` 表示目前有未確認的輸入。
- `setVal(value, notify = false)` 設定選項，預設不觸發回調。不存在的值會被忽略。
- `unmount()` 關閉浮層並清理節點、監聽器與語言訂閱。
