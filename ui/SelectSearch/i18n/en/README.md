# Single-select dropdown that supports searching by name, code, and alias

Type a keyword to filter options, then use arrow keys and Enter to confirm, or click with a mouse or touch. Esc cancels editing and restores the previous selection. When focus leaves the input, a full match is auto-confirmed. The floating panel is positioned via [dropPanel](https://webc.site/zh/ui/dropPanel); long lists reuse the virtual scrollbar from [Scroll](https://webc.site/zh/ui/Scroll), and the panel height adjusts to content after filtering.

```js
const city = SelectSearch(form)
city.init('City', [['tokyo', 'Tokyo'], ['paris', 'Paris']])
```

```js
const airport = SelectSearch(form, onChange, form)
airport.init('Airport', [
  ['pudong', 'Shanghai Pudong', 'PVG', ['Shanghai', 'Pudong']],
  ['haneda', 'Tokyo Haneda', 'HND', ['Tokyo', 'Haneda']]
], 'haneda')
```

- `SelectSearch(dom, onChange?, anchor?)` mounts inside `dom`. `onChange(value)` is called when the user confirms a new selection. The floating panel defaults to the same width as the input field; a composite form row can also be passed in as the alignment element.
- `init(label, item_li, value?)` updates the label and options in place. Each item is `[unique_value, name, code?, alias_list?]`; all fields are strings, and the alias list is an array of strings. Name supports partial matching; code and aliases support prefix matching. When a code is set, the code is displayed upon selection with the name floating above.
- Omitting `value` preserves the current selection; if it becomes invalid, the first item is selected. An empty list disables the input. When the list is updated, the currently typed keyword is retained.
- `input` is a native input element. `getVal()` returns the confirmed value, or an empty string if the list is empty. `isEditing()` indicates whether there is unconfirmed input.
- `setVal(value, notify = false)` sets the selection; the callback is not triggered by default. Non-existent values are ignored.
- `unmount()` closes the floating panel and cleans up nodes, listeners, and language subscriptions.
