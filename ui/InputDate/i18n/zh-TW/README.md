# 可手動輸入或從行事曆選擇日期、月份和年份

按需要選擇精度。出發日期使用 `InputDate`，帳單月份使用 `InputMonth`，畢業年份使用 `InputYear`。月份和年份不會補全虛構的日或月。

```js
const departure = InputDate(form)
departure.init('出發日期')
```

## 輸入與選擇

- 輸入 `20280229`、`2028/2/29` 或 `2028-2-29`，按下 Enter 鍵或離開輸入框後，統一顯示為 `2028-02-29`。無效日期會保留原文並提示，按下 Esc 鍵可恢復上次有效值。
- 點擊右側行事曆，或在輸入框內按下 ↓ 鍵即可展開。點擊頂部的年份或月份可跳轉選擇，左右按鈕可用來翻頁。每個星期從星期一開始。
- 在日期格內使用方向鍵移動，Page Up 和 Page Down 可用來翻頁，按下 Enter 鍵或空格鍵即可選定。按下 Esc 鍵可收起行事曆，瀏覽期間不會變更已選值。
- 底部可清空值，或按裝置的本地日期選擇今天、本月或今年。

## 精度與返回值

```js
const bill = InputMonth(form, onChange),
  graduation = InputYear(form)

bill.init('帳單月份')
bill.setVal('2026-06')
graduation.init('畢業年份')
graduation.setVal('2024')
```

- 同一模組會預設匯出 `InputDate`，並具名匯出 `InputMonth`、`InputYear`。三個入口都接受掛載容器和可選的 `onChange(value)`。
- 值依次為 `YYYY-MM-DD`、`YYYY-MM`、`YYYY`，年份範圍為 0001 至 9999。清空時為 `''`。僅在用戶提交的有效值發生變化時通知。
- `init(label)` 會更新浮動標籤。切換語言時可再次呼叫，並保留輸入、選擇和瀏覽位置。
- `setVal(text, notify = false)` 會寫入並整理格式。成功時返回 `true`，無效時返回 `false` 並維持原值。傳入 `true` 可在值變化時通知。
- `getVal()` 會返回上次提交的有效值。`input` 是原生輸入框，支援設定 `name`、`required`、`disabled`。要讀取未提交的原文，請使用 `input.value`。
- `unmount()` 會收起行事曆，並移除節點和監聽器。
