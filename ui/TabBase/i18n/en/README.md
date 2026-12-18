# A label navigation with customizable appearance

[Tab](https://webc.site/zh/ui/Tab) and [TabLine](https://webc.site/zh/ui/TabLine) share this set of selection states and keyboard operations. You can use them directly when you only need label navigation.

```js
const { nav, setVal, setLabels, unmount } = TabBase(
  host,
  [['day', 'Day'], ['week', 'Week']],
  'day',
  (value, keyboard) => show(value)
)
```

- Each item consists of a value, a label, and an optional `render(button, label)`. The render callback can return a cleanup function.
- The left and right arrow keys cycle through items, while `Home` and `End` select the first and last items. Label buttons use `.TabBtn`, and `.A` is added when selected.
- `setVal(value, false)` does not trigger the fourth parameter `onChange(value, keyboard)` when toggling. The fifth parameter `onSelect(value, index, previous)` is used to synchronize the external view and is also called during initialization and silent toggles. The previous index passed on the first call is -1.
- Use `setLabels(labels)` to update the labels in place, and call `unmount()` when unmounting.

## Parameters and Exports

- `TabBase(dom, item_li, active_val, onChange, onSelect)` returns `{ nav, setVal, setLabels, unmount }`. Each item in `item_li` is `[value, label = '', render?]`; `render(button, label)` may return a cleanup function. When `active_val` is not found, the first item is selected.
- `onChange(value, keyboard)` is triggered when the user switches; `keyboard` indicates whether the switch was made via the keyboard. `onSelect(value, index, previous)` is triggered after initialization, user switching, and silent switching; the previous index is -1 on initialization.
- `setVal(value, notify = true, keyboard = false)` updates the selected value; when `notify` is false, `onChange` is not invoked. `setLabels(label_li)` updates label text by index; items not provided are kept as-is.
