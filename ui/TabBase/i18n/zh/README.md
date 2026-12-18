# 可自定义外观的标签导航

[Tab](https://webc.site/zh/ui/Tab) 和 [TabLine](https://webc.site/zh/ui/TabLine) 共用这套选中状态和键盘操作。只需要标签导航时可以直接使用。

```js
const { nav, setVal, setLabels, unmount } = TabBase(
  host,
  [['day', '日'], ['week', '周']],
  'day',
  (value, keyboard) => show(value)
)
```

- 每项依次是值、标签和可选的 `render(button, label)`。渲染回调可返回清理函数。
- 左右方向键循环切换，`Home` 和 `End` 选中首尾。标签按钮使用 `.TabBtn`，选中时增加 `.A`。
- `setVal(value, false)` 切换时不触发第四个参数 `onChange(value, keyboard)`。第五个参数 `onSelect(value, index, previous)` 用于同步外部视图，初始化和静默切换时也会执行。首次调用的上一项下标是 -1。
- 用 `setLabels(labels)` 原地更新标签，卸载时调用 `unmount()`。

## 参数与导出

- `TabBase(dom, item_li, active_val, onChange, onSelect)` 返回 `{ nav, setVal, setLabels, unmount }`。`item_li` 每项是 `[value, label = '', render?]`，`render(button, label)` 可返回清理函数。`active_val` 不存在时选中第一项。
- `onChange(value, keyboard)` 在用户切换时触发，`keyboard` 表示通过键盘切换。`onSelect(value, index, previous)` 在初始化、用户切换和静默切换后触发，初始化的上一项下标为 -1。
- `setVal(value, notify = true, keyboard = false)` 更新选中值，`notify` 为假时不调用 `onChange`。`setLabels(label_li)` 按下标更新标签文案，未提供的项保持原样。
