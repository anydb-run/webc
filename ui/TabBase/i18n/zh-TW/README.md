# 可自訂外觀的標籤導航

[Tab](https://webc.site/zh/ui/Tab) 和 [TabLine](https://webc.site/zh/ui/TabLine) 共用這套選中狀態和鍵盤操作。只需要標籤導航時可以直接使用。

```js
const { nav, setVal, setLabels, unmount } = TabBase(
  host,
  [['day', '日'], ['week', '週']],
  'day',
  (value, keyboard) => show(value)
)
```

- 每項依次是值、標籤和可選的 `render(button, label)`。渲染回調可傳回清理函式。
- 左右方向鍵循環切換，`Home` 和 `End` 選中首尾。標籤按鈕使用 `.TabBtn`，選中時增加 `.A`。
- `setVal(value, false)` 切換時不觸發第四個參數 `onChange(value, keyboard)`。第五個參數 `onSelect(value, index, previous)` 用於同步外部視圖，初始化和靜默切換時也會執行。首次呼叫的上一項下標是 -1。
- 用 `setLabels(labels)` 原地更新標籤，卸載時呼叫 `unmount()`。

## 參數與匯出

- `TabBase(dom, item_li, active_val, onChange, onSelect)` 傳回 `{ nav, setVal, setLabels, unmount }`。`item_li` 每項是 `[value, label = '', render?]`，`render(button, label)` 可傳回清理函式。`active_val` 不存在時選中第一項。
- `onChange(value, keyboard)` 在用戶切換時觸發，`keyboard` 表示透過鍵盤切換。`onSelect(value, index, previous)` 在初始化、用戶切換和靜默切換後觸發，初始化的上一項下標為 -1。
- `setVal(value, notify = true, keyboard = false)` 更新選中值，`notify` 為假時不呼叫 `onChange`。`setLabels(label_li)` 按下標更新標籤文案，未提供的項保持原樣。
